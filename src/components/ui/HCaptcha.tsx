import HCaptcha from '@hcaptcha/react-hcaptcha'

interface HCaptchaProps {
    onVerify: (token: string | null) => void
    siteKey?: string
}

export function HCaptchaComponent({ onVerify, siteKey = '10000000-ffff-ffff-ffff-000000000001' }: HCaptchaProps) {
    return (
        <div className="flex justify-center">
            <HCaptcha
                sitekey={siteKey}
                onVerify={(token) => onVerify(token)}
                onExpire={() => onVerify(null)}
                theme="dark"
            />
        </div>
    )
}