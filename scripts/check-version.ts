import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import { readJsonSync } from '@vunk/shared/node/fs'
import { entryPackage } from '@lib-env/path'

/**
 * 发布前守卫：比较 packages/entry 的版本和 npm 上的 latest。
 *
 * 踩过的坑：npm 上 latest 已经是 2.19.28，仓库里还停在 2.19.20，按 2.19.21 发出去
 * 会被 npm 以 "previously published version ... is higher than the new version"
 * 拒掉；反过来，直接从落后的 master 发 2.19.29，又会把 dev 线上的功能从包里"抹掉"。
 * 所以把判断提前到这里：
 *
 * - 仓库版本 > latest → 正常发布
 * - 仓库版本 = latest → 已经发过，跳过（push 时没改版本号的正常情况）
 * - 仓库版本 < latest → 漏了 bump，直接失败
 */
function compareVersion (a: string, b: string): number {
  const pa = a.split('-')[0].split('.').map(Number)
  const pb = b.split('-')[0].split('.').map(Number)
  for (let i = 0; i < 3; i++) {
    const diff = (pa[i] ?? 0) - (pb[i] ?? 0)
    if (diff !== 0)
      return diff
  }
  return 0
}

function writeOutput (key: string, value: string): void {
  const line = `${key}=${value}\n`
  const file = process.env.GITHUB_OUTPUT
  if (file)
    fs.appendFileSync(file, line)
  console.log(`${key}=${value}`)
}

/**
 * 发布前守卫：上一个 tag 必须是当前 HEAD 的祖先。
 *
 * 踩过的坑：2.19.21 ~ 2.19.28 是直接在 `dev` 线上打 tag 发的，`master` 基线还停在
 * 2.19.20；两条线分叉，导致 **版本号更高的包装的是更少的功能**，下游升级即回退。
 * 子集关系靠版本号比较根本挡不住，只能看提交图。
 *
 * 只比 tag 还不够：`--is-ancestor` 需要两个 commit 对象都在本地。checkout 是
 * fetch-depth: 0（带 tags）时一定有，浅克隆或对象缺失（exit 128）只 warn 不拦。
 */
function assertTagAncestry (version: string): void {
  let tags: string[]
  try {
    tags = execFileSync('git', ['tag', '--list', 'v*', '--sort=-v:refname'], { encoding: 'utf8' })
      .split('\n')
      .map(t => t.trim())
      .filter(Boolean)
  }
  catch {
    console.warn('::warning::读取 git tag 失败，跳过 tag 祖先校验')
    return
  }

  const current = `v${version}`
  // 取版本号严格小于当前版本的最近一个 tag；等于当前版本的说明是重跑，跳过
  const prev = tags.find(tag => tag !== current && compareVersion(tag.replace(/^v/, ''), version) < 0)
  if (!prev) {
    console.log(`::notice::找不到比 ${current} 更早的 tag，跳过 tag 祖先校验`)
    return
  }

  try {
    execFileSync('git', ['merge-base', '--is-ancestor', prev, 'HEAD'], { stdio: 'pipe' })
    console.log(`::notice::${prev} 是 HEAD 的祖先，tag 基线正常`)
  }
  catch (error) {
    // exit 1 = 明确不是祖先；其余（128 = 对象缺失）视为环境问题，不拦发布
    if ((error as { status?: number }).status !== 1) {
      console.warn(`::warning::无法比对 ${prev} 与 HEAD（对象缺失？），跳过 tag 祖先校验`)
      return
    }
    console.error(`::error::上一个 tag ${prev} 不是 HEAD 的祖先，这条发布线和上一个版本分叉了。`)
    console.error('2.19.x 就踩过这个：版本号更高、功能反而更少，下游升级即回归。')
    console.error(`先确认 v${version} 要包含 ${prev} 的全部提交，再把发布分支拉回 master 上打 tag。`)
    process.exit(1)
  }
}

async function main (): Promise<void> {
  const pkg = readJsonSync(entryPackage) as { name: string, version: string }
  const { name, version } = pkg
  writeOutput('value', version)

  let latest: string | undefined
  try {
    const res = await fetch(
      `https://registry.npmjs.org/${name.replace('/', '%2F')}`,
      { headers: { accept: 'application/json' } },
    )
    if (res.ok) {
      const meta = await res.json() as { 'dist-tags'?: Record<string, string> }
      latest = meta['dist-tags']?.latest
    }
  }
  catch (error) {
    console.warn(`::warning::读取 registry 失败，跳过版本守卫：${(error as Error).message}`)
  }

  if (!latest) {
    writeOutput('exists', 'false')
    console.log(`::notice::registry 上没有 ${name} 的 latest，准备首次发布 ${version}`)
    return
  }

  writeOutput('latest', latest)

  const diff = compareVersion(version, latest)
  if (diff < 0) {
    writeOutput('exists', 'true')
    console.error(`::error::仓库版本 ${version} 低于 npm 上的 latest ${latest}，说明漏了 bump。`)
    console.error('先把 packages/entry/package.json 的 version 调高，再合并这个 PR。')
    process.exit(1)
  }

  if (diff === 0) {
    writeOutput('exists', 'true')
    console.log(`::notice::${name}@${version} 已经是 latest，本次跳过发布`)
    return
  }

  writeOutput('exists', 'false')
  assertTagAncestry(version)
  console.log(`::notice::准备发布 ${name}@${version}，registry latest 为 ${latest}`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
