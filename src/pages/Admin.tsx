import { motion } from 'framer-motion';
import { Mail, CheckCircle, Trash2, Shield, Calendar, Clock, User, MessageSquare } from 'lucide-react';
import { useState, useEffect } from 'react';

interface Message {
  id: string;
  name: string;
  email: string;
  message: string;
  date: string;
  status: 'new' | 'read';
}

const Admin = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('portfolio_messages');
    if (saved) {
      setMessages(JSON.parse(saved));
    }
  }, []);

  const markAsRead = (id: string) => {
    const updated = messages.map(m => m.id === id ? { ...m, status: 'read' as const } : m);
    setMessages(updated);
    localStorage.setItem('portfolio_messages', JSON.stringify(updated));
  };

  const deleteMessage = (id: string) => {
    const updated = messages.filter(m => m.id !== id);
    setMessages(updated);
    localStorage.setItem('portfolio_messages', JSON.stringify(updated));
    if (selectedMessage?.id === id) setSelectedMessage(null);
  };

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="container mx-auto px-6 py-20 min-h-screen"
    >
      <div className="flex justify-between items-center mb-12">
        <div>
          <div className="flex items-center gap-2 text-primary mb-2">
            <Shield className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Administrator Portal</span>
          </div>
          <h2 className="text-4xl font-black">Message <span className="text-gradient">Control Center</span></h2>
        </div>
        <div className="glass px-6 py-3 rounded-2xl flex items-center gap-4">
          <div className="text-right">
             <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Total Inbound</p>
             <p className="text-xl font-bold">{messages.length}</p>
          </div>
          <div className="w-[1px] h-8 bg-white/10" />
          <div className="text-right">
             <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">New</p>
             <p className="text-xl font-bold text-primary">{messages.filter(m => m.status === 'new').length}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Message List */}
        <div className="lg:col-span-5 space-y-4 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
          {messages.length === 0 ? (
            <div className="glass p-12 text-center rounded-[30px] border border-white/5 opacity-40 italic">
               No messages received yet.
            </div>
          ) : (
            messages.map((m) => (
              <motion.div 
                key={m.id}
                onClick={() => { setSelectedMessage(m); if(m.status === 'new') markAsRead(m.id); }}
                className={`glass p-6 rounded-3xl border border-white/5 cursor-pointer transition-all hover:bg-white/5 ${selectedMessage?.id === m.id ? 'border-primary/40 bg-white/5 ring-1 ring-primary/20' : ''} ${m.status === 'new' ? 'border-l-4 border-l-primary' : ''}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-white/90">{m.name}</h4>
                  <span className="text-[9px] text-white/30 uppercase font-mono">{m.date}</span>
                </div>
                <p className="text-xs text-white/50 line-clamp-1">{m.message}</p>
              </motion.div>
            ))
          )}
        </div>

        {/* Message Preview */}
        <div className="lg:col-span-7">
          {selectedMessage ? (
            <motion.div 
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="glass p-10 md:p-14 rounded-[50px] border border-white/10 sticky top-24"
            >
              <div className="flex justify-between items-start mb-10">
                <div className="flex items-center gap-6">
                   <div className="w-16 h-16 rounded-3xl bg-primary/20 flex items-center justify-center text-primary text-2xl font-black">
                     {selectedMessage.name.charAt(0)}
                   </div>
                   <div>
                     <h3 className="text-2xl font-bold">{selectedMessage.name}</h3>
                     <p className="text-primary font-mono text-sm">{selectedMessage.email}</p>
                   </div>
                </div>
                <button 
                  onClick={() => deleteMessage(selectedMessage.id)}
                  className="w-12 h-12 rounded-2xl bg-red-500/10 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-8">
                <div className="flex gap-12">
                   <div className="flex items-center gap-3 text-white/40">
                      <Calendar className="w-4 h-4" /> <span className="text-xs font-mono">{selectedMessage.date}</span>
                   </div>
                   <div className="flex items-center gap-3 text-white/40">
                      <MessageSquare className="w-4 h-4" /> <span className="text-xs uppercase tracking-widest font-bold">Standard Inquiry</span>
                   </div>
                </div>

                <div className="bg-white/5 border border-white/5 p-8 rounded-3xl min-h-[200px] text-white/70 leading-relaxed italic">
                  "{selectedMessage.message}"
                </div>

                <div className="pt-8 border-t border-white/5 flex gap-4">
                  <a 
                    href={`mailto:${selectedMessage.email}`}
                    className="flex-1 py-4 bg-white text-black font-black rounded-2xl text-center hover:scale-[1.02] transition-transform"
                  >
                    REPLY VIA GMAIL
                  </a>
                  <button 
                    onClick={() => setSelectedMessage(null)}
                    className="px-8 py-4 glass font-bold rounded-2xl text-white/40 hover:text-white transition-all"
                  >
                    CLOSE
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="h-full min-h-[50vh] glass rounded-[50px] border border-dashed border-white/10 flex flex-col items-center justify-center text-white/20 p-12 text-center">
               <User className="w-20 h-20 mb-6 opacity-5" />
               <p className="text-lg font-bold italic tracking-wider">Select a message for detailed encryption-standard review.</p>
            </div>
          )}
        </div>
      </div>
    </motion.main>
  );
};

export default Admin;
