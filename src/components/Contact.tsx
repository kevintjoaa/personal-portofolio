import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import { PersonalInfo } from '../data/portfolioData';

interface ContactProps {
  personal: PersonalInfo;
}

export const Contact: React.FC<ContactProps> = ({ personal }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    serviceType: 'Rekrutmen Full-Time (Job Offer)',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Mohon lengkapi Nama, Email, dan Pesan Anda.');
      return;
    }

    setStatus('submitting');

    // Simulate submission
    setTimeout(() => {
      setStatus('success');
      setFormData({
        name: '',
        email: '',
        subject: '',
        serviceType: 'Rekrutmen Full-Time (Job Offer)',
        message: ''
      });
    }, 1000);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-slate-900/30 dark:bg-slate-950/40 light:bg-slate-50/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-widest font-bold text-primary-400 mb-2">
            KONTAK & REKRUTMEN
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Mari Bahas Peluang Kerja & Kerja Sama Proyek
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-cyan mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Direct Information Cards */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-2xl font-bold text-white dark:text-white light:text-slate-900 mb-2">
              Siap Bergabung dengan Tim Hebat Anda
            </h3>
            <p className="text-sm sm:text-base text-slate-400 dark:text-slate-400 light:text-slate-600 leading-relaxed mb-6">
              Apakah perusahaan Anda sedang mencari Frontend Developer atau Full-Stack Engineer yang teliti, cepat belajar, dan berpengalaman? Silakan hubungi saya melalui form atau saluran langsung di bawah ini.
            </p>

            <div className="space-y-4">
              <a
                href={`mailto:${personal.email}`}
                className="group flex items-start gap-4 p-5 rounded-2xl bg-slate-900/80 dark:bg-slate-900/80 light:bg-white border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 hover:border-primary-500/50 transition-all shadow-card"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-500/10 text-primary-400 flex items-center justify-center group-hover:bg-primary-500 group-hover:text-white transition-colors">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs uppercase font-bold text-slate-400">Email Langsung</h4>
                  <p className="text-sm sm:text-base font-semibold text-white dark:text-white light:text-slate-900 group-hover:text-primary-400 transition-colors">
                    {personal.email}
                  </p>
                  <span className="text-xs text-primary-400 font-medium">Klik untuk mengirim email</span>
                </div>
              </a>

              <a
                href={`tel:${personal.phone.replace(/[^0-9+]/g, '')}`}
                className="group flex items-start gap-4 p-5 rounded-2xl bg-slate-900/80 dark:bg-slate-900/80 light:bg-white border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 hover:border-primary-500/50 transition-all shadow-card"
              >
                <div className="w-12 h-12 rounded-xl bg-accent-cyan/10 text-accent-cyan flex items-center justify-center group-hover:bg-accent-cyan group-hover:text-slate-950 transition-colors">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs uppercase font-bold text-slate-400">Telepon & WhatsApp</h4>
                  <p className="text-sm sm:text-base font-semibold text-white dark:text-white light:text-slate-900 group-hover:text-accent-cyan transition-colors">
                    {personal.phone}
                  </p>
                  <span className="text-xs text-accent-cyan font-medium">Tersedia di jam kerja</span>
                </div>
              </a>

              <div className="flex items-start gap-4 p-5 rounded-2xl bg-slate-900/80 dark:bg-slate-900/80 light:bg-white border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 shadow-card">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs uppercase font-bold text-slate-400">Lokasi Domisili</h4>
                  <p className="text-sm sm:text-base font-semibold text-white dark:text-white light:text-slate-900">
                    {personal.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-2xl bg-slate-900/80 dark:bg-slate-900/80 light:bg-white border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 shadow-card">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs uppercase font-bold text-slate-400">Waktu Respon</h4>
                  <p className="text-sm sm:text-base font-semibold text-emerald-400">
                    Maksimal 24 Jam Kerja
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-slate-900/90 dark:bg-slate-900/90 light:bg-white border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 shadow-card">
              
              <h3 className="text-xl font-bold text-white dark:text-white light:text-slate-900 mb-6 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary-400" />
                <span>Kirim Pesan atau Tawaran Pekerjaan</span>
              </h3>

              {status === 'success' && (
                <div className="p-4 mb-6 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 flex items-start gap-3 animate-fadeIn">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-sm">Pesan Berhasil Dikirim!</h5>
                    <p className="text-xs mt-1">Terima kasih atas pesan Anda. Saya akan meninjau dan merespon kembali secepatnya melalui email.</p>
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div className="p-4 mb-6 rounded-2xl bg-rose-500/15 border border-rose-500/30 text-rose-300 flex items-start gap-3 animate-fadeIn">
                  <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-sm">Terjadi Kesalahan</h5>
                    <p className="text-xs mt-1">{errorMessage}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 dark:text-slate-300 light:text-slate-700 uppercase tracking-wider mb-2">
                      Nama Lengkap / Perusahaan *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe / PT Teknologi Maju"
                      className="w-full px-4 py-3 rounded-xl bg-slate-800/60 dark:bg-slate-800/60 light:bg-slate-50 border border-slate-700/80 dark:border-slate-700/80 light:border-slate-300 text-white dark:text-white light:text-slate-900 focus:outline-none focus:border-primary-500 text-sm"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 dark:text-slate-300 light:text-slate-700 uppercase tracking-wider mb-2">
                      Alamat Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. recruiter@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-800/60 dark:bg-slate-800/60 light:bg-slate-50 border border-slate-700/80 dark:border-slate-700/80 light:border-slate-300 text-white dark:text-white light:text-slate-900 focus:outline-none focus:border-primary-500 text-sm"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 dark:text-slate-300 light:text-slate-700 uppercase tracking-wider mb-2">
                      Jenis Keperluan
                    </label>
                    <select
                      name="serviceType"
                      value={formData.serviceType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-slate-800/60 dark:bg-slate-800/60 light:bg-slate-50 border border-slate-700/80 dark:border-slate-700/80 light:border-slate-300 text-white dark:text-white light:text-slate-900 focus:outline-none focus:border-primary-500 text-sm"
                    >
                      <option value="Rekrutmen Full-Time (Job Offer)">Rekrutmen Full-Time (Job Offer)</option>
                      <option value="Proyek Kontrak / Freelance">Proyek Kontrak / Freelance</option>
                      <option value="Konsultasi Arsitektur Web">Konsultasi Arsitektur Web</option>
                      <option value="Lainnya">Lainnya</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 dark:text-slate-300 light:text-slate-700 uppercase tracking-wider mb-2">
                      Subjek Pesan
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="e.g. Undangan Interview Frontend Engineer"
                      className="w-full px-4 py-3 rounded-xl bg-slate-800/60 dark:bg-slate-800/60 light:bg-slate-50 border border-slate-700/80 dark:border-slate-700/80 light:border-slate-300 text-white dark:text-white light:text-slate-900 focus:outline-none focus:border-primary-500 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 dark:text-slate-300 light:text-slate-700 uppercase tracking-wider mb-2">
                    Detail Pesan / Penawaran *
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tuliskan gambaran posisi, kualifikasi, atau proyek yang ingin Anda tawarkan..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-800/60 dark:bg-slate-800/60 light:bg-slate-50 border border-slate-700/80 dark:border-slate-700/80 light:border-slate-300 text-white dark:text-white light:text-slate-900 focus:outline-none focus:border-primary-500 text-sm resize-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-primary-600 to-indigo-600 hover:from-primary-500 hover:to-indigo-500 shadow-glow transition-all duration-200 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{status === 'submitting' ? 'Mengirim...' : 'Kirim Pesan Sekarang'}</span>
                </button>
              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
