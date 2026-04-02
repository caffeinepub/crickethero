import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.match(/^[^@]+@[^@]+\.[^@]+$/))
      e.email = "Valid email required";
    if (!form.subject.trim()) e.subject = "Subject is required";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setForm({ name: "", email: "", subject: "", message: "" });
    toast.success("Message sent! We'll get back to you within 24 hours.");
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "support@crickethero.in",
      sub: "We reply within 24 hours",
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+91 98765 43210",
      sub: "Mon-Sat, 9AM to 7PM",
    },
    {
      icon: MapPin,
      title: "Address",
      value: "42, MG Road, Bengaluru, Karnataka 560001",
      sub: "Visit our showroom",
    },
    {
      icon: Clock,
      title: "Business Hours",
      value: "Mon-Sat: 9AM – 7PM",
      sub: "Sunday: 10AM – 4PM",
    },
  ];

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <section
        className="bg-cricket-header text-white py-14"
        data-ocid="contact.section"
      >
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <p className="text-cricket-green text-xs font-bold uppercase tracking-[3px] mb-3">
            Get in Touch
          </p>
          <h1 className="text-4xl font-display font-black uppercase mb-3">
            Contact <span className="text-cricket-green">Us</span>
          </h1>
          <p className="text-white/70 text-sm max-w-md mx-auto">
            Have a question about a product or order? Our team is here to help.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-10">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-card border border-cricket-border rounded-2xl p-8 shadow-card"
            >
              <h2 className="text-lg font-display font-bold uppercase tracking-wide mb-6">
                Send us a Message
              </h2>
              <form
                onSubmit={handleSubmit}
                className="space-y-4"
                data-ocid="contact.section"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label
                      htmlFor="contact-name"
                      className="text-xs font-semibold mb-1.5 block"
                    >
                      Your Name
                    </Label>
                    <Input
                      id="contact-name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Rahul Sharma"
                      data-ocid="contact.input"
                    />
                    {errors.name && (
                      <p
                        className="text-cricket-red text-xs mt-1"
                        data-ocid="contact.error_state"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label
                      htmlFor="contact-email"
                      className="text-xs font-semibold mb-1.5 block"
                    >
                      Email Address
                    </Label>
                    <Input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="rahul@example.com"
                      data-ocid="contact.input"
                    />
                    {errors.email && (
                      <p
                        className="text-cricket-red text-xs mt-1"
                        data-ocid="contact.error_state"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>
                <div>
                  <Label
                    htmlFor="contact-subject"
                    className="text-xs font-semibold mb-1.5 block"
                  >
                    Subject
                  </Label>
                  <Input
                    id="contact-subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Order query / Product question"
                    data-ocid="contact.input"
                  />
                  {errors.subject && (
                    <p
                      className="text-cricket-red text-xs mt-1"
                      data-ocid="contact.error_state"
                    >
                      {errors.subject}
                    </p>
                  )}
                </div>
                <div>
                  <Label
                    htmlFor="contact-message"
                    className="text-xs font-semibold mb-1.5 block"
                  >
                    Message
                  </Label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help..."
                    rows={5}
                    data-ocid="contact.textarea"
                  />
                  {errors.message && (
                    <p
                      className="text-cricket-red text-xs mt-1"
                      data-ocid="contact.error_state"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>
                <Button
                  type="submit"
                  className="bg-cricket-green text-white hover:bg-cricket-green-hover font-bold h-11 w-full sm:w-auto px-8"
                  disabled={loading}
                  data-ocid="contact.submit_button"
                >
                  {loading ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send size={16} className="mr-2" /> Send Message
                    </>
                  )}
                </Button>
              </form>
            </motion.div>

            {/* Contact Info Cards */}
            <div className="space-y-4">
              {contactInfo.map(({ icon: Icon, title, value, sub }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-card border border-cricket-border rounded-xl p-5 flex gap-4 shadow-card"
                  data-ocid={`contact.card.${i + 1}`}
                >
                  <div className="w-10 h-10 rounded-xl bg-cricket-green-light flex items-center justify-center flex-shrink-0">
                    <Icon size={18} className="text-cricket-green" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-0.5">
                      {title}
                    </p>
                    <p className="text-sm font-semibold">{value}</p>
                    <p className="text-xs text-muted-foreground">{sub}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
