import React, { useState, useRef, useEffect } from "react";

const INITIAL_MESSAGES = [
  {
    sender: "bot",
    text: "Salam! Main Raja Salman Nadeem ka assistant hoon. Projects, skills, services ya contact ke baare mein puchh sakte hain.",
  },
];

const QUICK = [
  ["💼 Services", "Services kya hain?"],
  ["🗂️ Projects", "Projects dikhao"],
  ["⚡ Tech Stack", "Tech stack kya hai?"],
  ["🎓 Education", "Education kya hai?"],
  ["💰 Budget", "Budget kitna hoga?"],
  ["📞 Contact", "Contact details batao"],
];

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isTyping, isOpen]);

  const getBotResponse = (userText) => {
    const text = userText.toLowerCase().trim();
    const has = (...words) => words.some((w) => text.includes(w));
    const hasWord = (...words) => words.some((w) => new RegExp(`\\b${w}\\b`).test(text));

    // Acknowledgments / short conversational phrases
    if (["acha", "ok", "okay", "sahi hai", "sahi", "theek hai", "got it", "great", "zabardast", "thanks", "thank you", "shukriya"].includes(text)) {
      return "Ji bilkul! Agar koi aur sawal ho ya project discuss karna ho, toh zaroor batayein.";
    }

    // Hire / availability
    if (has("hire", "available", "freelance", "work with", "kaam karwa", "project dena", "kaam dena")) {
      return "Ji, Raja Salman freelance projects ke liye available hain. Apne project ki details Contact Form mein likh dein ya WhatsApp par message karein, aam taur par ek din ke andar jawab mil jata hai.";
    }

    // CV / resume
    if (has("cv", "resume", "biodata")) {
      return "Hero section mein 'Download CV' button se Salman ki CV PDF download ho jati hai.";
    }

    // Projects
    if (has("project", "portfolio", "work done", "egc", "waterlink", "sparkle", "store")) {
      return "Selected Work mein yeh projects hain:\n\n• EGC Educational Guidance Center (Django, egccenter.site)\n• WaterLink Water Supply App (Flutter)\n• Sparkle & Shine (cleaning services website)\n• Raja Store (Shopify e-commerce)";
    }

    // Experience
    if (has("experience", "tajurba", "journey", "since")) {
      return "Salman 2024 se freelance web developer aur designer hain: Django web apps, Figma UI/UX design, aur IT/web design instructor ke taur par bhi kaam kar rahe hain.";
    }

    // Education
    if (has("study", "education", "university", "degree", "padhai", "student", "suffa", "data science")) {
      return "Salman DHA Suffa University mein BS Data Science (2026–2030) kar rahe hain. Isse pehle unhone Allama Iqbal Govt Boys Science College se HSSC Pre-Engineering kiya.";
    }

    // Location
    if (has("where", "location", "kahan", "city", "karachi", "pakistan")) {
      return "Salman Karachi, Pakistan mein based hain aur remote clients ke saath bhi kaam karte hain.";
    }

    // Identity & Intro
    if (has("kon ho", "kaun ho", "who are you", "intro", "about")) {
      return "Main Raja Salman Nadeem ka assistant hoon. Woh Full-Stack Developer, UI/UX aur Graphic Designer hain, aur AI/Data Science mein bhi dilchaspi rakhte hain.";
    }

    // Casual / How are you
    if (has("kya haal", "kaise ho", "how are you", "kya chal raha")) {
      return "Main bilkul theek-thaak! Aap batayein, aaj kis project ya service ke baare mein baat karni hai?";
    }

    // Pricing
    if (has("price", "cost", "rate", "budget", "paise", "charge", "kitne")) {
      return "Project ki cost uske scope aur time-frame par depend karti hai. Exact budget estimate ke liye Contact Form fill karein ya WhatsApp par connect karein.";
    }

    // Contact & WhatsApp
    if (has("contact", "email", "number", "phone", "rabta", "whatsapp", "mail")) {
      return "Aap Contact Form fill karke email bhej sakte hain, ya niche WhatsApp button se seedha chat kar sakte hain.\n\nEmail: rajasalman044164@gmail.com";
    }

    // Skills & Stack
    if (has("skill", "tech", "stack", "python", "react", "django", "flutter", "figma")) {
      return "Core stack:\n\n• Backend: Python, Django, PostgreSQL, Supabase\n• Frontend: React, JavaScript, Tailwind, HTML/CSS\n• Design: Figma, UI/UX, Graphic Design\n• Mobile: Flutter, Firebase\n• Deploy: Git, Render";
    }

    // Services & Work Scope
    if (has("service", "kaam", "offer", "website", "app", "design")) {
      return "Raja Salman yeh services dete hain:\n\n• Web Development (Django, React)\n• UI/UX Design (Figma)\n• E-Commerce Solutions\n• Brand Identity & Graphic Design";
    }

    // Greetings (checked last, whole words only)
    if (hasWord("hi", "hello", "hey", "aoa", "salam", "slam", "assalam")) {
      return "Walaikum Assalam! Aapka khair-maqdam hai. Aaj main aapki kya madad karoon?";
    }

    return "Main aapka message samajh raha hoon. Niche diye quick options try karein ya Contact Form / WhatsApp se direct baat kar lein!";
  };

  const handleSend = (textToSend) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg = { sender: "user", text: query };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");

    setIsTyping(true);

    // Natural typing delay like ChatGPT
    setTimeout(() => {
      const botReply = { sender: "bot", text: getBotResponse(query) };
      setMessages((prev) => [...prev, botReply]);
      setIsTyping(false);
    }, 750);
  };

  return (
    <div className="fixed bottom-24 right-6 z-50 flex flex-col items-end font-sans">
      {isOpen && (
        <div className="mb-4 w-80 sm:w-96 h-[480px] bg-[#0c1017]/95 backdrop-blur-md border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden transition-all duration-300">
          {/* Header */}
          <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/5">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
              <div>
                <span className="font-mono text-sm font-semibold text-white block">RSN AI Assistant</span>
                <span className="text-[10px] text-emerald-400/80 font-mono">Online • Powered by RSN</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white transition-colors text-lg"
            >
              ✕
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-sm scrollbar-thin scrollbar-thumb-white/10">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 whitespace-pre-line leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-emerald-500 text-black font-medium rounded-br-none"
                      : "bg-white/10 text-gray-200 border border-white/5 rounded-bl-none"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* ChatGPT-style Typing Dots Animation */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white/10 text-gray-200 border border-white/5 rounded-2xl rounded-bl-none px-4 py-3 flex gap-1.5 items-center">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                  <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                  <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce"></span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Quick Choice Chips */}
          <div className="px-3 py-2 border-t border-white/5 bg-white/[0.02] flex gap-2 overflow-x-auto text-xs no-scrollbar">
            {QUICK.map(([label, q]) => (
              <button
                key={label}
                onClick={() => handleSend(q)}
                className="px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 text-emerald-400 border border-emerald-500/20 whitespace-nowrap transition-all"
              >
                {label}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 border-t border-white/10 flex gap-2 bg-white/5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything..."
              className="flex-1 bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-emerald-500 transition-colors"
            />
            <button
              type="submit"
              className="bg-emerald-500 text-black px-4 py-2 rounded-xl text-sm font-semibold hover:bg-emerald-400 transition-colors"
            >
              Send
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 rounded-full bg-emerald-500 text-black shadow-lg flex items-center justify-center hover:scale-110 transition-transform duration-300"
        aria-label="Toggle Chat"
      >
        💬
      </button>
    </div>
  );
}