import SparkMD5 from 'spark-md5'
export function createFileChunk (file:File, size: number) {
  const chunks: Blob[] = []
  let cur = 0
  const intSize = parseInt(size + '')
  while (cur < file.size) {
    chunks.push(file.slice(cur, cur + intSize))
    cur += intSize
  }
  return chunks
}

/**
 * 文件抽样算hash
 * @param file 
 * @returns 
 */
export function calculateFileHashSample (file: File) {
  return new Promise<string>(resolve => {
    const spark = new SparkMD5.ArrayBuffer()
    const reader = new FileReader()
    // 文件大小
    const size = file.size
    const offset = 2 * 1024 * 1024

    const chunks = [file.slice(0, offset)]

    // 前面100K

    let cur = offset
    while (cur < size) {
      // 最后一块全部加进来
      if (cur + offset >= size) {
        chunks.push(file.slice(cur, cur + offset))
      } else {
        // 中间的 前中后去两个子杰
        const mid = cur + offset / 2
        const end = cur + offset
        chunks.push(file.slice(cur, cur + 2))
        chunks.push(file.slice(mid, mid + 2))
        chunks.push(file.slice(end - 2, end))
      }
      // 前取两个子杰
      cur += offset
    }
    // 拼接
    reader.readAsArrayBuffer(new Blob(chunks))
    // 最后100K
    reader.onload = e => {
      spark.append(e.target?.result as ArrayBuffer)
      resolve(spark.end())
    }
  })


} 
