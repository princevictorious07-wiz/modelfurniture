import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { WHATSAPP_DISPLAY, WHATSAPP_E164 } from '../data/catalog';

interface ConsultationErrors {
  name?: string;
  phone?: string;
  email?: string;
  guests?: string;
  date?: string;
  time?: string;
}

interface ContactErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ConsultationContactSection() {
  // Consultation form state
  const [resName, setResName] = useState('');
  const [resPhone, setResPhone] = useState('');
  const [resEmail, setResEmail] = useState('');
  const [resGuests, setResGuests] = useState('1');
  const [resDate, setResDate] = useState('');
  const [resTime, setResTime] = useState('');
  const [resErrors, setResErrors] = useState<ConsultationErrors>({});
  const [resConfirmation, setResConfirmation] = useState<{
    name: string;
    guests: string;
    date: string;
    time: string;
    phone: string;
  } | null>(null);

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactErrors, setContactErrors] = useState<ContactErrors>({});
  const [contactConfirmation, setContactConfirmation] = useState<{
    name: string;
    email: string;
  } | null>(null);

  const handleConsultationSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errors: ConsultationErrors = {};

    const trimmedName = resName.trim();
    const trimmedPhone = resPhone.trim();
    const trimmedEmail = resEmail.trim();
    const parsedGuests = parseInt(resGuests.trim(), 10);

    if (trimmedName.length < 3) {
      errors.name = 'Please enter your full name (at least 3 characters).';
    }
    if (!/^[0-9+\s-]{10,15}$/.test(trimmedPhone)) {
      errors.phone = 'Please enter a valid Nigerian phone number (e.g. 08067711844).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (Number.isNaN(parsedGuests) || parsedGuests < 1) {
      errors.guests = 'Please specify at least 1 visitor or room.';
    }
    if (!resDate) {
      errors.date = 'Please select a preferred date.';
    }
    if (!resTime) {
      errors.time = 'Please select a preferred time.';
    }

    setResErrors(errors);

    if (Object.keys(errors).length === 0) {
      setResConfirmation({
        name: trimmedName,
        guests: String(parsedGuests),
        date: resDate,
        time: resTime,
        phone: trimmedPhone,
      });
      setResName('');
      setResPhone('');
      setResEmail('');
      setResGuests('1');
      setResDate('');
      setResTime('');
    }
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errors: ContactErrors = {};

    const trimmedName = contactName.trim();
    const trimmedEmail = contactEmail.trim();
    const trimmedSubject = contactSubject.trim();
    const trimmedMessage = contactMessage.trim();

    if (trimmedName.length < 2) {
      errors.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (trimmedSubject.length < 3) {
      errors.subject = 'Please enter a subject.';
    }
    if (trimmedMessage.length < 10) {
      errors.message = 'Please enter a message (at least 10 characters).';
    }

    setContactErrors(errors);

    if (Object.keys(errors).length === 0) {
      setContactConfirmation({
        name: trimmedName,
        email: trimmedEmail,
      });
      setContactName('');
      setContactEmail('');
      setContactSubject('');
      setContactMessage('');
    }
  };

  const inputBaseClass =
    'min-h-[42px] w-full rounded-md border border-[#1A1816]/15 bg-white px-3.5 py-2 text-sm text-[#1A1816] placeholder:text-[#786F65] focus:border-[#8C4A27] focus:outline-none';

  return (
    <section className="border-t border-[#1A1816]/10 bg-[#F2EFE9]/55">
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Showroom Consultation Booking */}
          <div id="consultation" className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8C4A27] uppercase">
              Private Showroom Appointments
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[#1A1816] [text-wrap:balance]">
              Book an Interior Consultation
            </h2>
            <p className="mt-2.5 max-w-[50ch] text-sm leading-relaxed text-[#5C5349]">
              Schedule a guided showroom walkthrough to inspect timber finishes, velvet swatches, and bespoke room layouts with our specialists.
            </p>

            {resConfirmation && (
              <div
                role="status"
                className="mt-6 flex items-start gap-3 rounded-lg border border-emerald-700/20 bg-emerald-50 p-4 text-sm text-emerald-950"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                  aria-hidden="true"
                />
                <p className="leading-relaxed">
                  <strong>Appointment Confirmed.</strong> Thank you, {resConfirmation.name}. Your consultation for {resConfirmation.guests} visitor(s)/room(s) on{' '}
                  <strong>{resConfirmation.date}</strong> at <strong>{resConfirmation.time}</strong> has been booked. We will reach out via {resConfirmation.phone}.
                </p>
              </div>
            )}

            <form
              onSubmit={handleConsultationSubmit}
              noValidate
              className="mt-6 space-y-4 rounded-lg border border-[#1A1816]/10 bg-white p-6 sm:p-7"
            >
              <div>
                <label htmlFor="res-name" className="block text-xs font-semibold text-[#1A1816]">
                  Full Name
                </label>
                <input
                  id="res-name"
                  type="text"
                  value={resName}
                  onChange={(e) => setResName(e.target.value)}
                  placeholder="Chinedu Okafor"
                  className={`mt-1.5 ${inputBaseClass}`}
                />
                {resErrors.name && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {resErrors.name}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="res-phone" className="block text-xs font-semibold text-[#1A1816]">
                    Phone Number
                  </label>
                  <input
                    id="res-phone"
                    type="tel"
                    value={resPhone}
                    onChange={(e) => setResPhone(e.target.value)}
                    placeholder="08067711844"
                    className={`mt-1.5 ${inputBaseClass}`}
                  />
                  {resErrors.phone && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {resErrors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="res-email" className="block text-xs font-semibold text-[#1A1816]">
                    Email Address
                  </label>
                  <input
                    id="res-email"
                    type="email"
                    value={resEmail}
                    onChange={(e) => setResEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={`mt-1.5 ${inputBaseClass}`}
                  />
                  {resErrors.email && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {resErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="res-guests" className="block text-xs font-semibold text-[#1A1816]">
                    Visitors / Rooms
                  </label>
                  <input
                    id="res-guests"
                    type="number"
                    min={1}
                    value={resGuests}
                    onChange={(e) => setResGuests(e.target.value)}
                    className={`mt-1.5 tabular-nums ${inputBaseClass}`}
                  />
                  {resErrors.guests && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {resErrors.guests}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="res-date" className="block text-xs font-semibold text-[#1A1816]">
                    Preferred Date
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    value={resDate}
                    onChange={(e) => setResDate(e.target.value)}
                    className={`mt-1.5 ${inputBaseClass}`}
                  />
                  {resErrors.date && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {resErrors.date}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="res-time" className="block text-xs font-semibold text-[#1A1816]">
                    Preferred Time
                  </label>
                  <input
                    id="res-time"
                    type="time"
                    value={resTime}
                    onChange={(e) => setResTime(e.target.value)}
                    className={`mt-1.5 ${inputBaseClass}`}
                  />
                  {resErrors.time && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {resErrors.time}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#1A1816] px-6 py-2.5 text-sm font-semibold text-[#FAF9F6] transition-colors duration-150 hover:bg-[#8C4A27]"
              >
                Confirm Showroom Appointment
              </button>
            </form>
          </div>

          {/* Right: Direct Contact Form & Showroom Info */}
          <div id="contact" className="lg:col-span-6 lg:border-l lg:border-[#1A1816]/10 lg:pl-14">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8C4A27] uppercase">
              Direct Showroom Concierge
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[#1A1816] [text-wrap:balance]">
              Send Us a Message
            </h2>
            <p className="mt-2.5 max-w-[50ch] text-sm leading-relaxed text-[#5C5349]">
              Have questions about custom upholstery dimensions, bulk office furnishing, or interstate delivery timelines? Write to our showroom team.
            </p>

            {contactConfirmation && (
              <div
                role="status"
                className="mt-6 flex items-start gap-3 rounded-lg border border-emerald-700/20 bg-emerald-50 p-4 text-sm text-emerald-950"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                  aria-hidden="true"
                />
                <p className="leading-relaxed">
                  <strong>Message Sent.</strong> Thank you, {contactConfirmation.name}. Prince Globe Furniture has received your message and will reply to{' '}
                  <strong>{contactConfirmation.email}</strong> shortly.
                </p>
              </div>
            )}

            <form
              onSubmit={handleContactSubmit}
              noValidate
              className="mt-6 space-y-4 rounded-lg border border-[#1A1816]/10 bg-white p-6 sm:p-7"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[#1A1816]">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Amaka Nwosu"
                    className={`mt-1.5 ${inputBaseClass}`}
                  />
                  {contactErrors.name && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {contactErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[#1A1816]">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="amaka@example.com"
                    className={`mt-1.5 ${inputBaseClass}`}
                  />
                  {contactErrors.email && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {contactErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#1A1816]">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={contactSubject}
                  onChange={(e) => setContactSubject(e.target.value)}
                  placeholder="Custom sofa sizing & delivery to Abuja"
                  className={`mt-1.5 ${inputBaseClass}`}
                />
                {contactErrors.subject && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {contactErrors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-[#1A1816]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="Tell us about your space, timeline, or preferred pieces..."
                  className="mt-1.5 w-full rounded-md border border-[#1A1816]/15 bg-white px-3.5 py-2.5 text-sm text-[#1A1816] placeholder:text-[#786F65] focus:border-[#8C4A27] focus:outline-none"
                />
                {contactErrors.message && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {contactErrors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#8C4A27] px-6 py-2.5 text-sm font-semibold text-[#FAF9F6] transition-colors duration-150 hover:bg-[#70391C]"
              >
                Send Message
              </button>
            </form>

            {/* Showroom Contact Strip */}
            <div className="mt-6 grid grid-cols-1 gap-4 text-sm text-[#4A443E] sm:grid-cols-3">
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#8C4A27]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#1A1816]">Sales Line</p>
                  <a
                    href={`tel:${WHATSAPP_DISPLAY}`}
                    className="tabular-nums hover:text-[#8C4A27] hover:underline"
                  >
                    {WHATSAPP_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MessageCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#8C4A27]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-[#1A1816]">WhatsApp</p>
                  <a
                    href={`https://wa.me/${WHATSAPP_E164}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#8C4A27] hover:underline"
                  >
                    Chat Directly
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8C4A27]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#1A1816]">Showroom Hours</p>
                  <p className="flex items-center gap-1">
                    Mon–Sat · 9am–6pm
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs text-[#6B6258]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#8C4A27]" aria-hidden="true" />
              <span>Nationwide delivery across Lagos, Abuja, Port Harcourt & major Nigerian cities.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
