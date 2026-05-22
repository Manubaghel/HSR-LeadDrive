import { Mail, MessageCircle, Phone } from "lucide-react"

import { Button } from "@/components/ui/button"

type ContactActionsProps = {
  phone: string
  whatsapp: string
  email: string
}

export function ContactActions({ phone, whatsapp, email }: ContactActionsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <Button render={<a href={`tel:${phone}`} />}>
        <Phone className="size-4" />
        Call
      </Button>
      <Button variant="outline" render={<a href={`https://wa.me/${whatsapp}`} />}>
        <MessageCircle className="size-4" />
        WhatsApp
      </Button>
      <Button variant="outline" render={<a href={`mailto:${email}`} />}>
        <Mail className="size-4" />
        Email
      </Button>
    </div>
  )
}
