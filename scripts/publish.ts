import { spawnSync } from 'node:child_process'
import {series} from 'gulp'
import fsp from 'fs/promises'
import path from 'path'
import { entryPackage, distDir } from '@lib-env/path'

import { gulpTask } from '@vunk/shared/function'
import { readdirAsFlattenedTree, readJsonSync, writeJsonSync } from '@vunk/shared/node/fs'
import { existsSync } from 'fs'
import { replaceRight } from '@vunk/shared/string'

export default series(
  // gulpTask('update:vision', async () => {

  //   const fileObj = readJsonSync(entryPackage) as { version: string; module: string }
    
  //   // 默认小版本+1
  //   const versionList = fileObj.version.split('.')
  //   const sVersion = versionList.at(-1)
  //   if (sVersion) {
  //     versionList[versionList.length - 1] = +sVersion + 1 + ''
  //   }
  //   fileObj.version = versionList.join('.')
 
  //   writeJsonSync(entryPackage, fileObj, 2)

  // }),
  gulpTask('destPkg', async () => {
    const distPkgFile = path.resolve(distDir, './package.json')

    await fsp.cp(
      entryPackage,
      distPkgFile,
    )
    // 处理 pkg
    const jsonObj = readJsonSync(distPkgFile) as { 
      module: string, 
      main: string,
      exports: Record<string, {
        import?: string,
        types?: string,
        require?: string,
      }>
    }

    jsonObj.module = 'index.esm.js'
    jsonObj.main = 'index.esm.js'
    jsonObj.exports = {
      '.': {
        import: './index.esm.js',
        types: './index.d.ts',
      },
    }

    const distTree = readdirAsFlattenedTree(distDir)
    const modelEntries = distTree
      .filter(item => item.filename === 'index.mjs')


    modelEntries.forEach(item => {

      const cjsPath = replaceRight(item.id, '.mjs', '.cjs')
  
      let relativePath = path.relative(distDir, item.pid as string).replace(/\\/g, '/')
      
      relativePath = relativePath 
        ?  './' + relativePath
        : '.'
      
      jsonObj.exports[relativePath] = {
        import: `${relativePath}` + `/${item.filename}`,
        types: `${relativePath}` + `/${item.filename.replace('.mjs', '.d.ts')}`,
      }
  
      if (existsSync(cjsPath)) {
        jsonObj.exports[relativePath].require = `${relativePath}` + `/${item.filename.replace('.mjs', '.cjs')}`
      }
  
    })
  
    const srcTypeEntries = distTree
      .filter(item => item.filename === 'types.d.ts' && path.basename(item.pid as string) === 'src')
      
    srcTypeEntries.forEach(item => {
      let relativePath = path.relative(distDir, item.pid as string).replace(/\\/g, '/')

      relativePath = relativePath 
        ?  './' + relativePath
        : '.'

      const relativeFile = `${relativePath}` + `/${item.filename}`
      const relativeEntry = replaceRight(relativeFile, '.d.ts', '')

      jsonObj.exports[relativeEntry] = {
        types: relativeFile,
      }
    })
  
    const cssEntries = distTree
      .filter(item => item.filename === 'index.css')
      
    cssEntries.forEach(item => {
      let relativePath = path.relative(distDir, item.pid as string).replace(/\\/g, '/')
  
      relativePath = relativePath 
        ?  './' + relativePath
        : '.'

      const relativeFile = `${relativePath}` + `/${item.filename}`
  
      jsonObj.exports[relativeFile] = {
        import: relativeFile,
      }
    })
  
    writeJsonSync(distPkgFile, jsonObj, 2)
    
  }),
  
  gulpTask('publish', async () => {
    // --provenance 要拿 CI 的 OIDC 身份签名，本地跑会直接失败，所以只在 Actions 里加
    const isDryRun = process.env.DRY_RUN === 'true'
    const provenance = Boolean(process.env.GITHUB_ACTIONS) && !isDryRun

    const args = [
      'publish',
      '--registry',
      'https://registry.npmjs.org',
      '--access',
      'public',
    ]
    if (provenance) args.push('--provenance')
    if (isDryRun) args.push('--dry-run')

    // 用 spawnSync 自己收退出码：npm publish 会因为版本低于 registry 上的 latest
    // 而拒绝（比如仓库版本号落后于已发布版本），这种情况下绝不能让流水线报成功。
    const result = spawnSync('npm', args, {
      cwd: distDir,
      stdio: 'inherit',
      shell: process.platform === 'win32',
    })
    if (result.error) throw result.error
    if (result.status !== 0) throw new Error(`npm publish 失败，退出码 ${result.status}`)
  }),
)
