import { AtSign, CheckCircle2, Clock3, Mail, MapPin, MessageCircle } from "lucide-react";
import { useState } from "react";
import Button from "../components/Button";
import PageHero from "../components/PageHero";

const initial = { name: "", email: "", phone: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const update = (event) => { setForm({ ...form, [event.target.name]: event.target.value }); setErrors({ ...errors, [event.target.name]: "" }); };
  const submit = (event) => {
    event.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Informe seu nome.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Informe um e-mail válido.";
    if (!form.subject.trim()) next.subject = "Informe o assunto.";
    if (!form.message.trim()) next.message = "Escreva sua mensagem.";
    setErrors(next);
    if (!Object.keys(next).length) { setSent(true); setForm(initial); }
  };
  return (
    <>
      <PageHero eyebrow="Fale com a Titans" title="Estamos prontos para ouvir você.">Envie uma mensagem e conte o que procura. Este formulário oferece uma confirmação local demonstrativa e não envia dados a um servidor.</PageHero>
      <main className="section-shell grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
        <aside>
          <p className="eyebrow">Canais demonstrativos</p><h2 className="mt-5 text-3xl font-light text-white">Como prefere conversar?</h2>
          <div className="mt-8 space-y-4">
            <ContactItem icon={MessageCircle} label="WhatsApp" value="(11) 99999-9999" />
            <ContactItem icon={AtSign} label="Instagram" value="@titansmotors" />
            <ContactItem icon={Mail} label="E-mail" value="contato@titansmotors.com.br" />
            <ContactItem icon={MapPin} label="Endereço fictício" value="Av. Exemplo, 1000 — São Paulo, SP" />
            <ContactItem icon={Clock3} label="Atendimento" value="Seg. a sex., 9h às 18h" />
          </div>
        </aside>
        <form onSubmit={submit} noValidate className="border border-white/10 bg-[#111] p-6 md:p-9">
          {sent && <div className="mb-7 flex gap-3 border border-emerald-800/60 bg-emerald-950/30 p-4 text-sm text-emerald-300"><CheckCircle2 className="shrink-0" size={20} /><span>Mensagem registrada nesta demonstração. Em uma aplicação real, ela seria encaminhada à equipe.</span></div>}
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Nome *" name="name" value={form.name} onChange={update} error={errors.name} />
            <Field label="E-mail *" name="email" type="email" value={form.email} onChange={update} error={errors.email} />
            <Field label="Telefone" name="phone" value={form.phone} onChange={update} />
            <Field label="Assunto *" name="subject" value={form.subject} onChange={update} error={errors.subject} />
            <label className="sm:col-span-2 form-label">Mensagem *<textarea name="message" value={form.message} onChange={update} rows="6" className="form-control resize-none" placeholder="Como podemos ajudar?" />{errors.message && <span className="mt-1 block text-xs normal-case tracking-normal text-red-400">{errors.message}</span>}</label>
          </div>
          <Button type="submit" className="mt-6 w-full sm:w-auto">Enviar mensagem</Button>
        </form>
      </main>
    </>
  );
}

function ContactItem({ icon: Icon, label, value }) { return <div className="flex gap-4 border-b border-white/10 pb-4"><Icon size={20} className="mt-1 shrink-0 text-[#c9a45c]" /><div><p className="text-xs uppercase tracking-widest text-zinc-500">{label}</p><p className="mt-1 text-sm text-zinc-200">{value}</p></div></div>; }
function Field({ label, error, ...props }) { return <label className="form-label">{label}<input {...props} className="form-control" />{error && <span className="mt-1 block text-xs normal-case tracking-normal text-red-400">{error}</span>}</label>; }
