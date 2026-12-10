import { generateSecret, generateURI, verify } from 'otplib'
import QRCode from 'qrcode'

export interface GenerateTOTPSecretParams {
  username: string
  appName: string
}

export async function generateTOTPSecret(params: GenerateTOTPSecretParams) {
  const { username, appName } = params
  const secret = generateSecret()
  const otpauthUrl = generateURI({ issuer: appName, label: username, secret })
  const qrCode = await QRCode.toDataURL(otpauthUrl)
  return { qrCode, secret }
}

export interface VerifyTOTPTokenParams {
  token: string
  secret: string
}

export async function verifyTOTPToken(params: VerifyTOTPTokenParams) {
  const { token, secret } = params

  try {
    const { valid } = await verify({ token, secret })
    return valid
  } catch (error) {
    return false
  }
}
