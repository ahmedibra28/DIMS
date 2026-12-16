import { isAuth } from '@/lib/auth'
import { getEnvVariable, getErrorResponse } from '@/lib/helpers'
import { NextResponse } from 'next/server'
import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3'
import sharp from 'sharp'

const uploadObject = async (fileName: string, data: Buffer) => {
  const s3Client = new S3Client({
    endpoint: getEnvVariable('R2_ENDPOINT'),
    forcePathStyle: true,
    region: 'auto',
    credentials: {
      accessKeyId: getEnvVariable('R2_ACCESS_KEY_ID'),
      secretAccessKey: getEnvVariable('R2_SECRET_ACCESS_KEY'),
    },
  })

  const params = {
    Bucket: 'samtec',
    Key: fileName,
    Body: data,
    Metadata: {
      'x-amz-meta-my-key': 'your-value',
    },
  }

  try {
    const data = await s3Client.send(new PutObjectCommand(params))

    return data
  } catch (err: any) {
    console.log('Error', err?.message)
    throw {
      message: err?.message,
      status: 500,
    }
  }
}

export async function POST(req: Request) {
  try {
    await isAuth(req)

    const { searchParams } = new URL(req.url)
    const type = searchParams.get('type')

    const data = await req.formData()
    const files: File[] | null = data.getAll('file') as unknown as File[]

    const allowedImageTypes = ['.png', '.jpg', '.jpeg', '.gif']
    const allowedDocumentTypes = ['.pdf', '.doc', '.docx', '.txt']
    const allowedTypes = ['document', 'image']

    if (!allowedTypes.includes(type as string))
      return getErrorResponse('Invalid file type', 400)

    const isAllowed = files.every(file => {
      const ext = file.name.split('.').pop()?.toLowerCase()
      if (type === 'image') return allowedImageTypes.includes(`.${ext}`)
      if (type === 'document') return allowedDocumentTypes.includes(`.${ext}`)
    })

    if (!isAllowed) return getErrorResponse('Invalid file type', 400)

    const promises = files.map(async file => {
      const ext = file.name.split('.').pop()?.toLowerCase()
      const fileName = `${file.name.split('.')[0]}-${Date.now()}.${ext}`
      let buffer: Buffer<ArrayBufferLike> = Buffer.from(
        new Uint8Array(await file.arrayBuffer())
      )

      if (type === 'image') {
        const size = Buffer.byteLength(Buffer.from(buffer))
        if (size > 200000) {
          buffer = await sharp(buffer).resize(400).toBuffer()
        }
      }

      await uploadObject(fileName, buffer)
      return fileName
    })
    const fileUrls = await Promise.all(promises)
    return NextResponse.json({
      message: 'File uploaded successfully',
      data: fileUrls?.map(url => ({
        url: `https://pub-66c18af2921b49098c16b34249511c1f.r2.dev/${encodeURIComponent(url)}`,
      })),
    })
  } catch ({ status = 500, message }: any) {
    return getErrorResponse(message, status)
  }
}
