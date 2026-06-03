import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
// ================= STAGE 0: CUSTOM NATIVE SVG CHART COMPONENTS =================

// 1. Custom Area Chart
const CustomAreaChart = () => {
  const points = [
    { label: 'Mon', val: 120, x: 40, y: 128 },
    { label: 'Tue', val: 180, x: 113, y: 102 },
    { label: 'Wed', val: 150, x: 186, y: 115 },
    { label: 'Thu', val: 220, x: 260, y: 85 },
    { label: 'Fri', val: 310, x: 333, y: 46 },
    { label: 'Sat', val: 240, x: 406, y: 76 },
    { label: 'Sun', val: 290, x: 480, y: 55 },
  ];

  const linePath = `M ${points.map(p => `${p.x} ${p.y}`).join(' L ')}`;
  const areaPath = `M ${points[0].x} 170 L ${points.map(p => `${p.x} ${p.y}`).join(' L ')} L ${points[points.length - 1].x} 170 Z`;

  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <div className="relative w-full h-full">
      <svg className="w-full h-full text-blue-500" viewBox="0 0 520 200" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        <line x1="40" y1="170" x2="480" y2="170" stroke="#1f2937" strokeWidth="1" opacity="0.6" />
        <line x1="40" y1="120" x2="480" y2="120" stroke="#1f2937" strokeWidth="1" opacity="0.3" strokeDasharray="3 3" />
        <line x1="40" y1="70" x2="480" y2="70" stroke="#1f2937" strokeWidth="1" opacity="0.3" strokeDasharray="3 3" />
        <line x1="40" y1="20" x2="480" y2="20" stroke="#1f2937" strokeWidth="1" opacity="0.3" strokeDasharray="3 3" />

        <path d={areaPath} fill="url(#areaGradient)" />
        <path d={linePath} fill="none" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

        {points.map((p, idx) => (
          <g key={idx}>
            <circle
              cx={p.x}
              cy={p.y}
              r={hoveredIdx === idx ? "6" : "4"}
              fill="#131926"
              stroke="#3b82f6"
              strokeWidth="2.5"
              className="cursor-pointer transition-all duration-150"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            />
            <text x={p.x} y="190" textAnchor="middle" fill="#9ca3af" fontSize="11" fontWeight="500">
              {p.label}
            </text>
            {hoveredIdx === idx && (
              <g>
                <rect x={p.x - 28} y={p.y - 32} width="56" height="22" rx="4" fill="#1e293b" stroke="#374151" strokeWidth="1" />
                <text x={p.x} y={p.y - 17} textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">
                  {p.val} chats
                </text>
              </g>
            )}
          </g>
        ))}

        <text x="30" y="173" textAnchor="end" fill="#6b7280" fontSize="9">0</text>
        <text x="30" y="123" textAnchor="end" fill="#6b7280" fontSize="9">100</text>
        <text x="30" y="73" textAnchor="end" fill="#6b7280" fontSize="9">200</text>
        <text x="30" y="23" textAnchor="end" fill="#6b7280" fontSize="9">300</text>
      </svg>
    </div>
  );
};

// 2. Custom Line Chart
const CustomLineChart = () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  const aiPoints = [
    { label: 'Mon', val: 1.2, x: 50, y: 86 },
    { label: 'Tue', val: 1.4, x: 120, y: 72 },
    { label: 'Wed', val: 1.1, x: 190, y: 93 },
    { label: 'Thu', val: 1.3, x: 260, y: 79 },
    { label: 'Fri', val: 1.5, x: 330, y: 65 },
    { label: 'Sat', val: 1.2, x: 400, y: 86 },
    { label: 'Sun', val: 1.3, x: 470, y: 79 },
  ];

  const humanPoints = [
    { label: 'Mon', val: 185, x: 50, y: 66 },
    { label: 'Tue', val: 192, x: 120, y: 62 },
    { label: 'Wed', val: 178, x: 190, y: 70 },
    { label: 'Thu', val: 165, x: 260, y: 77 },
    { label: 'Fri', val: 210, x: 330, y: 52 },
    { label: 'Sat', val: 145, x: 400, y: 88 },
    { label: 'Sun', val: 155, x: 470, y: 83 },
  ];

  const aiPath = `M ${aiPoints.map(p => `${p.x} ${p.y}`).join(' L ')}`;
  const humanPath = `M ${humanPoints.map(p => `${p.x} ${p.y}`).join(' L ')}`;

  const [hoveredPoint, setHoveredPoint] = useState(null);

  return (
    <div className="relative w-full h-full">
      <svg className="w-full h-full" viewBox="0 0 520 200" preserveAspectRatio="xMidYMid meet">
        <line x1="45" y1="170" x2="480" y2="170" stroke="#1f2937" strokeWidth="1" opacity="0.6" />
        <line x1="45" y1="120" x2="480" y2="120" stroke="#1f2937" strokeWidth="1" opacity="0.3" strokeDasharray="3 3" />
        <line x1="45" y1="70" x2="480" y2="70" stroke="#1f2937" strokeWidth="1" opacity="0.3" strokeDasharray="3 3" />
        <line x1="45" y1="20" x2="480" y2="20" stroke="#1f2937" strokeWidth="1" opacity="0.3" strokeDasharray="3 3" />

        <path d={aiPath} fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d={humanPath} fill="none" stroke="#f472b6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

        {aiPoints.map((p, idx) => {
          const isHovered = hoveredPoint?.type === 'ai' && hoveredPoint?.idx === idx;
          return (
            <g key={`ai-${idx}`}>
              <circle
                cx={p.x}
                cy={p.y}
                r={isHovered ? "6" : "4"}
                fill="#131926"
                stroke="#38bdf8"
                strokeWidth="2"
                className="cursor-pointer transition-all"
                onMouseEnter={() => setHoveredPoint({ type: 'ai', idx })}
                onMouseLeave={() => setHoveredPoint(null)}
              />
              <text x={p.x} y="190" textAnchor="middle" fill="#9ca3af" fontSize="10">{days[idx]}</text>
              {isHovered && (
                <g>
                  <rect x={p.x - 30} y={p.y - 30} width="60" height="20" rx="4" fill="#1e293b" stroke="#374151" strokeWidth="1" />
                  <text x={p.x} y={p.y - 17} textAnchor="middle" fill="#38bdf8" fontSize="9" fontWeight="bold">AI: {p.val}s</text>
                </g>
              )}
            </g>
          );
        })}

        {humanPoints.map((p, idx) => {
          const isHovered = hoveredPoint?.type === 'human' && hoveredPoint?.idx === idx;
          return (
            <g key={`human-${idx}`}>
              <circle
                cx={p.x}
                cy={p.y}
                r={isHovered ? "6" : "4"}
                fill="#131926"
                stroke="#f472b6"
                strokeWidth="2"
                className="cursor-pointer transition-all"
                onMouseEnter={() => setHoveredPoint({ type: 'human', idx })}
                onMouseLeave={() => setHoveredPoint(null)}
              />
              {isHovered && (
                <g>
                  <rect x={p.x - 35} y={p.y - 30} width="70" height="20" rx="4" fill="#1e293b" stroke="#374151" strokeWidth="1" />
                  <text x={p.x} y={p.y - 17} textAnchor="middle" fill="#f472b6" fontSize="9" fontWeight="bold">Rep: {p.val}s</text>
                </g>
              )}
            </g>
          );
        })}

        <text x="45" y="15" fill="#38bdf8" fontSize="9" fontWeight="bold">← AI Response (sec)</text>
        <text x="480" y="15" textAnchor="end" fill="#f472b6" fontSize="9" fontWeight="bold">Human Response (sec) →</text>
      </svg>
    </div>
  );
};

// 3. Custom Donut Chart
const CustomDonutChart = () => {
  return (
    <div className="relative w-36 h-36 mx-auto flex items-center justify-center">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="30" fill="none" stroke="#1f2937" strokeWidth="10" opacity="0.3" />
        <circle cx="50" cy="50" r="30" fill="none" stroke="#38BDF8" strokeWidth="10" strokeDasharray="98.0 188.5" strokeDashoffset="0" />
        <circle cx="50" cy="50" r="30" fill="none" stroke="#C084FC" strokeWidth="10" strokeDasharray="52.8 188.5" strokeDashoffset="-98.0" />
        <circle cx="50" cy="50" r="30" fill="none" stroke="#F472B6" strokeWidth="10" strokeDasharray="22.6 188.5" strokeDashoffset="-150.8" />
        <circle cx="50" cy="50" r="30" fill="none" stroke="#FBBF24" strokeWidth="10" strokeDasharray="9.4 188.5" strokeDashoffset="-173.4" />
        <circle cx="50" cy="50" r="30" fill="none" stroke="#34D399" strokeWidth="10" strokeDasharray="5.7 188.5" strokeDashoffset="-182.8" />
      </svg>
      <div className="absolute w-22 h-22 bg-[#131926] rounded-full flex flex-col items-center justify-center shadow-lg border border-gray-800/40">
        <span className="text-xl font-bold tracking-tight text-white">5</span>
        <span className="text-[8px] text-gray-500 uppercase tracking-widest font-bold">Languages</span>
      </div>
    </div>
  );
};


// ================= STAGE 1: MAIN DASHBOARD COMPONENT =================

export default function Dashboard() {
  const navigate = useNavigate();

  // ── Auth: logged-in user ──
  const [authUser, setAuthUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('aether_auth');
    if (!stored) {
      navigate('/login', { replace: true });
      return;
    }
    setAuthUser(JSON.parse(stored));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('aether_auth');
    localStorage.removeItem('aether_activeTab');
    navigate('/login', { replace: true });
  };

  const [activeTab, setActiveTab] = useState(() => {
    return localStorage.getItem('aether_activeTab') || 'overview';
  });

  // ================= STATE PERSISTENCE: USERS CRUD =================
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('aether_users');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: "Hanna N.", email: "hanna.n@aetherai.com", role: "System Admin", status: "Active" },
      { id: 2, name: "John Doe", email: "john.d@enterprise.com", role: "Developer", status: "Active" },
      { id: 3, name: "Sarah Ahmed", email: "s.ahmed@global.io", role: "Support Agent", status: "Active" },
      { id: 4, name: "William King", email: "wking@tech.com", role: "Billing Manager", status: "Inactive" },
    ];
  });

  useEffect(() => {
    localStorage.setItem('aether_users', JSON.stringify(users));
  }, [users]);

  const [searchQuery, setSearchQuery] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState({ name: "", email: "", role: "Support Agent", status: "Active" });

  // ================= STATE PERSISTENCE: LIVE CHAT =================
  const [chatSessions, setChatSessions] = useState(() => {
    const saved = localStorage.getItem('aether_chats');
    // Migration: اگر پرانا data ہے (بغیر userId) تو reset کریں
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.length > 0 && parsed[0].userId === undefined) {
        localStorage.removeItem('aether_chats');
      } else {
        return parsed;
      }
    }
    return [
      {
        id: 1,
        userId: 2,
        customer: "John Doe",
        email: "john.d@enterprise.com",
        status: "Active",
        lastInquiry: "Where is my package #AX42...",
        agent: "Aether AI",
        resolution: "98% Match",
        messages: [
          { sender: "customer", text: "Where is my package #AX42...?" },
          { sender: "ai", text: "Checking your routing details. It is currently with the local dispatch wing in Zurich." }
        ]
      },
      {
        id: 2,
        userId: 3,
        customer: "Sarah Ahmed",
        email: "s.ahmed@global.io",
        status: "Pending",
        lastInquiry: "Need to update billing info...",
        agent: "Marcus L. (Human)",
        resolution: "Transferred",
        messages: [
          { sender: "customer", text: "Need to update billing info..." },
          { sender: "ai", text: "Understood. Re-routing you to a live human agent from billing team." }
        ]
      },
      {
        id: 3,
        userId: 4,
        customer: "William King",
        email: "wking@tech.com",
        status: "Resolved",
        lastInquiry: "API integration successful!",
        agent: "Aether AI",
        resolution: "Auto-Solved",
        messages: [
          { sender: "customer", text: "API integration successful!" },
          { sender: "ai", text: "System connection established. Your developer credentials are now active." }
        ]
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('aether_chats', JSON.stringify(chatSessions));
  }, [chatSessions]);

  const [activeSessionId, setActiveSessionId] = useState(() => {
    const saved = localStorage.getItem('aether_activeSessionId');
    return saved ? parseInt(saved) : 1;
  });
  const [chatInput, setChatInput] = useState("");

  const activeSession = chatSessions.find(s => s.id === activeSessionId) || chatSessions[0];

  // ================= STATE PERSISTENCE: SETTINGS =================
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('aether_settings');
    return saved ? JSON.parse(saved) : {
      temperature: 0.7,
      maxTokens: 512,
      systemPrompt: "You are AetherAI, a helpful multilingual sentiment customer support assistant.",
      language: "English",
      sentimentAnalysis: true,
      autoTransfer: false,
      auditLogging: true,
      apiKey: "",
    };
  });

  useEffect(() => {
    localStorage.setItem('aether_settings', JSON.stringify(settings));
  }, [settings]);
  
  // ================= STATE PERSISTENCE: ACTIVE TAB & SESSION =================
  useEffect(() => {
    localStorage.setItem('aether_activeTab', activeTab);
  }, [activeTab]);

  useEffect(() => {
    localStorage.setItem('aether_activeSessionId', activeSessionId.toString());
  }, [activeSessionId]);

  const [showKey, setShowKey] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // ================= HANDLERS: USERS CRUD =================
  const handleAddUser = (e) => {
    e.preventDefault();
    if (!currentUser.name || !currentUser.email) return;
    const newUser = {
      ...currentUser,
      id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1
    };
    setUsers([...users, newUser]);

    // نئے user کا chat session بھی بناؤ
    const newSessionId = chatSessions.length > 0 ? Math.max(...chatSessions.map(s => s.id)) + 1 : 1;
    const newSession = {
      id: newSessionId,
      userId: newUser.id,
      customer: newUser.name,
      email: newUser.email,
      status: newUser.status === 'Active' ? 'Active' : 'Pending',
      lastInquiry: "New conversation started...",
      agent: "Aether AI",
      resolution: "Pending",
      messages: [
        { sender: "ai", text: `Hello ${newUser.name}! Welcome to AetherAI support. How can I assist you today?` }
      ]
    };
    setChatSessions(prev => [...prev, newSession]);

    setIsAddModalOpen(false);
    setCurrentUser({ name: "", email: "", role: "Support Agent", status: "Active" });
  };

  const handleEditUserClick = (user) => {
    setCurrentUser(user);
    setIsEditModalOpen(true);
  };

  const handleEditUserSave = (e) => {
    e.preventDefault();
    setUsers(users.map(u => u.id === currentUser.id ? currentUser : u));

    // chat session میں بھی نام اور email update کریں
    setChatSessions(prev => prev.map(s =>
      s.userId === currentUser.id
        ? { ...s, customer: currentUser.name, email: currentUser.email,
            status: currentUser.status === 'Active' ? s.status : 'Pending' }
        : s
    ));

    setIsEditModalOpen(false);
    setCurrentUser({ name: "", email: "", role: "Support Agent", status: "Active" });
  };

  const handleDeleteUser = (user) => {
    setUserToDelete(user);
    setIsDeleteModalOpen(true);
  };

  const confirmDeleteUser = () => {
    setUsers(users.filter(u => u.id !== userToDelete.id));

    // اس user کا chat session بھی delete کریں
    setChatSessions(prev => {
      const remaining = prev.filter(s => s.userId !== userToDelete.id);
      // اگر active session delete ہو گئی تو پہلی session کو active کریں
      if (remaining.length > 0 && !remaining.find(s => s.id === activeSessionId)) {
        setActiveSessionId(remaining[0].id);
      }
      return remaining;
    });

    setIsDeleteModalOpen(false);
    setUserToDelete(null);
  };

  const cancelDeleteUser = () => {
    setIsDeleteModalOpen(false);
    setUserToDelete(null);
  };

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // ================= HANDLERS: LIVE CHAT SIMULATOR =================
  const handleSendChatMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = { sender: "ai", text: chatInput };
    
    const updatedSessions = chatSessions.map(session => {
      if (session.id === activeSessionId) {
        return {
          ...session,
          messages: [...session.messages, userMsg],
          lastInquiry: chatInput.length > 25 ? chatInput.substring(0, 25) + "..." : chatInput
        };
      }
      return session;
    });

    setChatSessions(updatedSessions);
    setChatInput("");

    setTimeout(() => {
      const customerReplies = [
        "Thanks for the update! I appreciate the help.",
        "Understood. Is there anything else I need to configure?",
        "Okay, I will verify my dashboard and let you know if it works.",
        "Perfect! Thank you so much, have a great day.",
        "Got it, that resolves my issue completely!"
      ];
      const randomReply = customerReplies[Math.floor(Math.random() * customerReplies.length)];
      const customerMsg = { sender: "customer", text: randomReply };

      setChatSessions(prevSessions => prevSessions.map(session => {
        if (session.id === activeSessionId) {
          return {
            ...session,
            messages: [...session.messages, customerMsg]
          };
        }
        return session;
      }));
    }, 1200);
  };

  // ================= HANDLERS: SETTINGS =================
  const handleSaveSettings = (e) => {
    e.preventDefault();
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const languageData = [
    { name: 'English', value: 5200, color: '#38BDF8' },
    { name: 'Spanish', value: 2800, color: '#C084FC' },
    { name: 'French', value: 1200, color: '#F472B6' },
    { name: 'German', value: 500, color: '#FBBF24' },
    { name: 'Urdu/Hindi', value: 300, color: '#34D399' },
  ];

  return (
    <div className="flex h-screen w-full bg-[#0B0F19] text-gray-100 overflow-hidden font-sans">
      
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/60 z-40" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* ================= LEFT SIDEBAR ================= */}
      <aside className={`fixed md:relative inset-y-0 left-0 w-64 bg-[#131926] border-r border-gray-800/80 flex flex-col justify-between p-6 shrink-0 z-50 font-sans transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
        
        {/* Mobile close button */}
        <button 
          onClick={() => setIsSidebarOpen(false)} 
          className="md:hidden absolute top-4 right-4 text-gray-400 hover:text-white"
        >
          <X size={24} />
        </button>

        <div>
          <div className="mb-10 px-2">
            <h2 className="text-2xl font-bold tracking-wider text-blue-400">AetherAI</h2>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">Enterprise Command Center</p>
          </div>
          
          <nav className="space-y-1.5 mt-8 md:mt-0">
            <button 
              onClick={() => { setActiveTab('overview'); setIsSidebarOpen(false); }} 
              className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition cursor-pointer ${
                activeTab === 'overview' ? 'bg-blue-600/15 text-blue-400' : 'text-gray-400 hover:bg-gray-800/40 hover:text-gray-200'
              }`}
            >
              <span>📊</span> Overview
            </button>
            <button 
              onClick={() => { setActiveTab('livechat'); setIsSidebarOpen(false); }} 
              className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition cursor-pointer ${
                activeTab === 'livechat' ? 'bg-blue-600/15 text-blue-400' : 'text-gray-400 hover:bg-gray-800/40 hover:text-gray-200'
              }`}
            >
              <span>💬</span> Live Chat
            </button>
            <button 
              onClick={() => { setActiveTab('analytics'); setIsSidebarOpen(false); }} 
              className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition cursor-pointer ${
                activeTab === 'analytics' ? 'bg-blue-600/15 text-blue-400' : 'text-gray-400 hover:bg-gray-800/40 hover:text-gray-200'
              }`}
            >
              <span>📈</span> Analytics
            </button>
            <button 
              onClick={() => { setActiveTab('users'); setIsSidebarOpen(false); }} 
              className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition cursor-pointer ${
                activeTab === 'users' ? 'bg-blue-600/15 text-blue-400' : 'text-gray-400 hover:bg-gray-800/40 hover:text-gray-200'
              }`}
            >
              <span>👥</span> Users / Agents
            </button>
            <button 
              onClick={() => { setActiveTab('settings'); setIsSidebarOpen(false); }} 
              className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition cursor-pointer ${
                activeTab === 'settings' ? 'bg-blue-600/15 text-blue-400' : 'text-gray-400 hover:bg-gray-800/40 hover:text-gray-200'
              }`}
            >
              <span>⚙️</span> Settings
            </button>
          </nav>
        </div>

        <div className="border-t border-gray-800/60 pt-4 px-2 space-y-3">
          {/* Logged-in user info */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center font-bold text-xs tracking-wider text-white shadow-md shrink-0">
              {authUser?.initials || 'U'}
            </div>
            <div className="truncate flex-1">
              <h4 className="text-sm font-semibold text-gray-200 truncate">{authUser?.name || 'User'}</h4>
              <p className="text-[11px] text-gray-400 truncate">{authUser?.role || ''}</p>
            </div>
          </div>
          {/* Logout button */}
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 transition cursor-pointer"
          >
            <span>🚪</span> Sign Out
          </button>
        </div>
      </aside>

      {/* ================= MAIN DASHBOARD CONTAINER ================= */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden bg-[#0B0F19] p-4 md:p-8 flex flex-col relative font-sans w-full">
        
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <button 
              className="md:hidden text-gray-400 hover:text-white bg-gray-800/50 p-2 rounded-lg" 
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu size={24} />
            </button>
            <div>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">
                System Control Panel
              </p>
            <h1 className="text-3xl font-extrabold tracking-tight text-white mt-0.5">
              {activeTab === 'overview' && "Command Center"}
              {activeTab === 'livechat' && "Live Dialogue Simulation"}
              {activeTab === 'analytics' && "Performance Analytics"}
              {activeTab === 'users' && "User Directory"}
              {activeTab === 'settings' && "Engine Settings"}
            </h1>
            </div>
          </div>
          <div className="self-start sm:self-center flex items-center gap-2 bg-emerald-500/10 text-emerald-400 px-3.5 py-1.5 rounded-full text-xs font-semibold border border-emerald-500/20 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            AI ENGINE: OPERATIONAL
          </div>
        </header>

        {/* ================= VIEW 1: OVERVIEW ================= */}
        {activeTab === 'overview' && (() => {
          const activeUsers   = users.filter(u => u.status === 'Active').length;
          const inactiveUsers = users.filter(u => u.status === 'Inactive').length;
          const activeChats   = chatSessions.filter(s => s.status === 'Active').length;
          const pendingChats  = chatSessions.filter(s => s.status === 'Pending').length;
          const resolvedChats = chatSessions.filter(s => s.status === 'Resolved').length;
          const totalChats    = chatSessions.length;
          const satisfactionRate = totalChats > 0
            ? Math.round((resolvedChats / totalChats) * 100 * 10) / 10
            : 0;
          const aiAvg = settings.temperature > 0.5 ? '1.3s' : '0.9s';

          return (
          <div className="space-y-8 animate-fadeIn">

            {/* ── 4 Stat Cards ── */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

              {/* Card 1 – Users */}
              <div className="bg-[#131926] p-6 rounded-2xl border border-gray-800/40 shadow-md">
                <p className="text-gray-400 text-xs uppercase tracking-wider font-semibold">Total Users</p>
                <div className="flex items-baseline gap-2 mt-2">
                  <h3 className="text-3xl font-bold tracking-tight text-white">{users.length}</h3>
                  <span className="text-emerald-400 text-xs font-semibold bg-emerald-500/10 px-1.5 py-0.5 rounded">
                    {activeUsers} Active
                  </span>
                </div>
                <p className="text-[11px] text-gray-500 mt-2">
                  {inactiveUsers > 0 ? `${inactiveUsers} Inactive` : 'All users active'}
                </p>
              </div>

              {/* Card 2 – Conversations */}
              <div className="bg-[#131926] p-6 rounded-2xl border border-gray-800/40 shadow-md">
                <p className="text-gray-400 text-xs uppercase tracking-wider font-semibold">Conversations</p>
                <div className="flex items-baseline gap-2 mt-2">
                  <h3 className="text-3xl font-bold tracking-tight text-white">{totalChats}</h3>
                  <span className="text-emerald-400 text-xs font-semibold bg-emerald-500/10 px-1.5 py-0.5 rounded">
                    {activeChats} Live
                  </span>
                </div>
                <div className="flex gap-3 mt-2">
                  <span className="text-[11px] text-amber-400">⏳ {pendingChats} Pending</span>
                  <span className="text-[11px] text-gray-500">✅ {resolvedChats} Resolved</span>
                </div>
              </div>

              {/* Card 3 – Avg AI Response */}
              <div className="bg-[#131926] p-6 rounded-2xl border border-gray-800/40 shadow-md">
                <p className="text-gray-400 text-xs uppercase tracking-wider font-semibold">Avg. AI Response</p>
                <div className="flex items-baseline gap-2 mt-2">
                  <h3 className="text-3xl font-bold tracking-tight text-white">{aiAvg}</h3>
                  <span className="text-emerald-400 text-xs font-semibold bg-emerald-500/10 px-1.5 py-0.5 rounded">Optimized</span>
                </div>
                <p className="text-[11px] text-gray-500 mt-2">
                  Temp: {settings.temperature} · Tokens: {settings.maxTokens}
                </p>
              </div>

              {/* Card 4 – Satisfaction Rate */}
              <div className="bg-[#131926] p-6 rounded-2xl border border-gray-800/40 shadow-md">
                <p className="text-gray-400 text-xs uppercase tracking-wider font-semibold">Satisfaction Rate</p>
                <div className="flex items-baseline gap-2 mt-2">
                  <h3 className="text-3xl font-bold tracking-tight text-white">
                    {totalChats > 0 ? `${satisfactionRate}%` : '—'}
                  </h3>
                  <span className={`text-xs font-semibold px-1.5 py-0.5 rounded ${
                    satisfactionRate >= 60
                      ? 'text-emerald-400 bg-emerald-500/10'
                      : satisfactionRate >= 30
                      ? 'text-amber-400 bg-amber-500/10'
                      : 'text-red-400 bg-red-500/10'
                  }`}>
                    {satisfactionRate >= 60 ? 'High' : satisfactionRate >= 30 ? 'Medium' : 'Low'}
                  </span>
                </div>
                <p className="text-[11px] text-gray-500 mt-2">
                  Based on {resolvedChats} resolved / {totalChats} total
                </p>
              </div>

            </div>

            {/* ── Chart ── */}
            <div className="bg-[#131926] p-6 rounded-2xl border border-gray-800/40 shadow-md">
              <h3 className="font-semibold text-sm uppercase tracking-wider text-gray-300 mb-6">Recent User Activity Trends</h3>
              <div className="h-64">
                <CustomAreaChart />
              </div>
            </div>

            {/* ── Hand-Off Queue Table ── */}
            <div className="bg-[#131926] rounded-2xl border border-gray-800/40 overflow-hidden shadow-md">
              <div className="p-4 border-b border-gray-800/60 bg-gray-900/10 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <h3 className="font-semibold text-sm uppercase tracking-wider text-gray-300">All Chat Queues</h3>
                  <div className="flex gap-2">
                    <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {activeChats} Active
                    </span>
                    <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      {pendingChats} Pending
                    </span>
                    <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-gray-700/20 text-gray-400 border border-gray-700/30">
                      {resolvedChats} Resolved
                    </span>
                  </div>
                </div>
                <button onClick={() => setActiveTab('livechat')} className="text-xs text-blue-400 hover:text-blue-300 transition cursor-pointer">
                  View Live Chats →
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-gray-900/20 text-gray-400 uppercase text-[10px] tracking-wider border-b border-gray-800/50">
                      <th className="p-3">Customer</th>
                      <th className="p-3">Email</th>
                      <th className="p-3">Assigned Bot/Rep</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Last Message Preview</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800/30">
                    {chatSessions.length > 0 ? chatSessions.map((session) => (
                      <tr
                        key={session.id}
                        onClick={() => { setActiveSessionId(session.id); setActiveTab('livechat'); }}
                        className="hover:bg-gray-800/10 transition-colors cursor-pointer"
                      >
                        <td className="p-3 font-semibold text-gray-200">{session.customer}</td>
                        <td className="p-3 text-gray-500 text-[11px]">{session.email}</td>
                        <td className="p-3 text-blue-400 font-medium">{session.agent}</td>
                        <td className="p-3">
                          <span className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-bold border uppercase ${
                            session.status === 'Active'   ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                            session.status === 'Pending'  ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                            'bg-gray-700/20 text-gray-400 border-gray-700/30'
                          }`}>
                            {session.status}
                          </span>
                        </td>
                        <td className="p-3 text-gray-400 truncate max-w-xs">{session.lastInquiry}</td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan="5" className="text-center p-8 text-gray-500 font-medium">
                          No conversations yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          );
        })()}


        {/* ================= VIEW 2: LIVE CHAT SIMULATOR ================= */}
        {activeTab === 'livechat' && (
          <div className="flex-1 grid grid-cols-1 xl:grid-cols-3 gap-6 min-h-[500px] animate-fadeIn font-sans">
            <div className="bg-[#131926] rounded-2xl border border-gray-800/40 flex flex-col overflow-hidden">
              <div className="p-4 border-b border-gray-800/60 bg-gray-900/10">
                <h3 className="font-semibold text-xs uppercase tracking-wider text-gray-300">Active Conversations</h3>
              </div>
              <div className="flex-1 overflow-y-auto divide-y divide-gray-850">
                {chatSessions.map((session) => (
                  <div
                    key={session.id}
                    onClick={() => setActiveSessionId(session.id)}
                    className={`p-4 cursor-pointer transition-colors ${
                      activeSessionId === session.id ? "bg-blue-600/15 border-l-4 border-blue-500" : "hover:bg-gray-800/20"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-semibold text-sm text-gray-200">{session.customer}</h4>
                      <span className={`inline-block px-2 py-0.5 rounded-full text-[8px] font-bold border uppercase ${
                        session.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                        session.status === 'Pending' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                        'bg-gray-700/20 text-gray-400 border-gray-700/30'
                      }`}>
                        {session.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-400 truncate">{session.lastInquiry}</p>
                    <div className="flex justify-between items-center mt-2 text-[10px] text-gray-500">
                      <span>{session.agent}</span>
                      <span>{session.resolution}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="xl:col-span-2 bg-[#131926] rounded-2xl border border-gray-800/40 flex flex-col justify-between overflow-hidden">
              <div className="p-4 border-b border-gray-800/60 bg-gray-900/15 flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-sm text-blue-400">{activeSession.customer}</h4>
                  <p className="text-[10px] text-gray-400 mt-0.5">Email: {activeSession.email} • Handled by: <span className="text-gray-300">{activeSession.agent}</span></p>
                </div>
                <div className="text-right">
                  <span className="text-[9px] font-semibold bg-blue-500/10 text-blue-300 px-2.5 py-1 rounded border border-blue-500/20">
                    Confidence: {activeSession.resolution}
                  </span>
                </div>
              </div>

              <div className="flex-1 p-6 overflow-y-auto space-y-4 max-h-[350px]">
                {activeSession.messages.map((msg, index) => (
                  <div key={index} className={`flex ${msg.sender === 'customer' ? 'justify-start' : 'justify-end'}`}>
                    <div className={`max-w-[70%] p-3.5 rounded-2xl shadow-sm ${
                      msg.sender === 'customer'
                        ? 'bg-gray-800 text-gray-100 rounded-tl-none border border-gray-700'
                        : 'bg-blue-600 text-white rounded-tr-none'
                    }`}>
                      <p className="text-xs leading-relaxed">{msg.text}</p>
                      <span className="text-[9px] text-gray-400 block mt-1.5 text-right font-medium">
                        {msg.sender === 'customer' ? 'Customer' : 'Agent (You)'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSendChatMessage} className="p-4 border-t border-gray-800/60 bg-gray-900/20 flex gap-3">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder={`Type a reply to ${activeSession.customer}...`}
                  className="flex-1 bg-[#0B1B47] border border-blue-900/80 rounded-xl px-4 py-3 text-xs text-white placeholder:text-gray-500 focus:border-blue-400 outline-none"
                />
                <button
                  type="submit"
                  className="bg-blue-500 hover:bg-blue-600 text-white px-5 rounded-xl text-xs font-semibold transition cursor-pointer"
                >
                  Send
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ================= VIEW 3: ANALYTICS ================= */}
        {activeTab === 'analytics' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-[#131926] p-6 rounded-2xl border border-gray-800/40 shadow-md">
                <h3 className="font-semibold text-sm uppercase tracking-wider text-gray-300 mb-4">Chat Traffic & Resolved Tickets</h3>
                <div className="h-64">
                  <CustomAreaChart />
                </div>
              </div>

              <div className="bg-[#131926] p-6 rounded-2xl border border-gray-800/40 shadow-md">
                <h3 className="font-semibold text-sm uppercase tracking-wider text-gray-300 mb-4">AI vs. Human Response Times</h3>
                <div className="h-64">
                  <CustomLineChart />
                </div>
              </div>
            </div>

            <div className="bg-[#131926] p-6 rounded-2xl border border-gray-800/40 shadow-md">
              <h3 className="font-semibold text-sm uppercase tracking-wider text-gray-300 mb-6">Language Demographics Breakdown</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="h-64 flex justify-center items-center">
                  <CustomDonutChart />
                </div>
                <div className="space-y-3.5">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-gray-400">Distribution Table</h4>
                  {languageData.map((entry, idx) => (
                    <div key={idx} className="flex justify-between items-center border-b border-gray-800/50 pb-2">
                      <div className="flex items-center gap-3 text-xs">
                        <span className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }}></span>
                        <span className="font-medium text-gray-200">{entry.name}</span>
                      </div>
                      <span className="text-xs font-semibold text-gray-300">{entry.value} chats ({(entry.value / 100).toFixed(0)}%)</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= VIEW 4: USERS CRUD ================= */}
        {activeTab === 'users' && (
          <div className="space-y-6 animate-fadeIn font-sans">
            <div className="flex flex-col md:flex-row justify-between gap-4">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search user by name, email or role..."
                className="w-full md:w-80 bg-[#131926] border border-gray-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder:text-gray-500 focus:border-blue-400 outline-none"
              />
              <button
                onClick={() => {
                  setCurrentUser({ name: "", email: "", role: "Support Agent", status: "Active" });
                  setIsAddModalOpen(true);
                }}
                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2.5 rounded-xl text-xs transition cursor-pointer self-start md:self-auto"
              >
                + Add User / Agent
              </button>
            </div>

            <div className="bg-[#131926] rounded-2xl border border-gray-800/40 overflow-hidden shadow-md">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-gray-900/20 text-gray-400 uppercase text-[10px] tracking-wider border-b border-gray-800/50">
                      <th className="p-4 font-semibold">User Details</th>
                      <th className="p-4 font-semibold">System Role</th>
                      <th className="p-4 font-semibold">Account Status</th>
                      <th className="p-4 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800/30">
                    {filteredUsers.length > 0 ? (
                      filteredUsers.map((user) => (
                        <tr key={user.id} className="hover:bg-gray-800/10 transition-colors">
                          <td className="p-4">
                            <p className="font-semibold text-gray-200">{user.name}</p>
                            <span className="text-[10px] text-gray-500">{user.email}</span>
                          </td>
                          <td className="p-4">
                            <span className="text-gray-300 font-medium">{user.role}</span>
                          </td>
                          <td className="p-4">
                            <span className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-bold border uppercase ${
                              user.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                              'bg-red-500/10 text-red-400 border-red-500/20'
                            }`}>
                              {user.status}
                            </span>
                          </td>
                          <td className="p-4 text-right space-x-2">
                            <button
                              onClick={() => handleEditUserClick(user)}
                              className="text-blue-400 hover:text-blue-300 transition-colors cursor-pointer text-xs font-semibold"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteUser(user)}
                              className="text-red-400 hover:text-red-300 transition-colors cursor-pointer text-xs font-semibold"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4" className="text-center p-8 text-gray-500 font-medium">
                          No users found matching query.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* ADD USER MODAL */}
            {isAddModalOpen && (
              <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
                <div className="bg-[#131926] border border-gray-800 rounded-2xl w-full max-w-md p-6 shadow-2xl relative">
                  <h3 className="text-lg font-bold text-white mb-4">Add System User</h3>
                  <form onSubmit={handleAddUser} className="space-y-4">
                    <div>
                      <label className="text-xs text-gray-400 block mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        value={currentUser.name}
                        onChange={(e) => setCurrentUser({...currentUser, name: e.target.value})}
                        placeholder="Johnathan Doe"
                        className="w-full bg-[#0B1B47] border border-blue-900/60 rounded-lg px-3.5 py-2 text-xs text-white outline-none focus:border-blue-400"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 block mb-1">Email Address</label>
                      <input
                        type="email"
                        required
                        value={currentUser.email}
                        onChange={(e) => setCurrentUser({...currentUser, email: e.target.value})}
                        placeholder="john.d@aether.ai"
                        className="w-full bg-[#0B1B47] border border-blue-900/60 rounded-lg px-3.5 py-2 text-xs text-white outline-none focus:border-blue-400"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs text-gray-400 block mb-1">System Role</label>
                        <select
                          value={currentUser.role}
                          onChange={(e) => setCurrentUser({...currentUser, role: e.target.value})}
                          className="w-full bg-[#0B1B47] border border-blue-900/60 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-blue-400"
                        >
                          <option>Support Agent</option>
                          <option>Developer</option>
                          <option>Billing Manager</option>
                          <option>System Admin</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-xs text-gray-400 block mb-1">Account Status</label>
                        <select
                          value={currentUser.status}
                          onChange={(e) => setCurrentUser({...currentUser, status: e.target.value})}
                          className="w-full bg-[#0B1B47] border border-blue-900/60 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-blue-400"
                        >
                          <option>Active</option>
                          <option>Inactive</option>
                        </select>
                      </div>
                    </div>
                    <div className="flex justify-end gap-3 pt-4">
                      <button
                        type="button"
                        onClick={() => setIsAddModalOpen(false)}
                        className="border border-gray-700 hover:bg-gray-800 text-gray-300 px-4 py-2 rounded-lg text-xs transition cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-xs transition cursor-pointer"
                      >
                        Add User
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* EDIT USER MODAL */}
            {isEditModalOpen && (
              <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
                <div className="bg-[#131926] border border-gray-800 rounded-2xl w-full max-w-md p-6 shadow-2xl relative">
                  <h3 className="text-lg font-bold text-white mb-4">Edit System User</h3>
                  <form onSubmit={handleEditUserSave} className="space-y-4">
                    <div>
                      <label className="text-xs text-gray-400 block mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        value={currentUser.name}
                        onChange={(e) => setCurrentUser({...currentUser, name: e.target.value})}
                        className="w-full bg-[#0B1B47] border border-blue-900/60 rounded-lg px-3.5 py-2 text-xs text-white outline-none focus:border-blue-400"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 block mb-1">Email Address</label>
                      <input
                        type="email"
                        required
                        value={currentUser.email}
                        onChange={(e) => setCurrentUser({...currentUser, email: e.target.value})}
                        className="w-full bg-[#0B1B47] border border-blue-900/60 rounded-lg px-3.5 py-2 text-xs text-white outline-none focus:border-blue-400"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs text-gray-400 block mb-1">System Role</label>
                        <select
                          value={currentUser.role}
                          onChange={(e) => setCurrentUser({...currentUser, role: e.target.value})}
                          className="w-full bg-[#0B1B47] border border-blue-900/60 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-blue-400"
                        >
                          <option>Support Agent</option>
                          <option>Developer</option>
                          <option>Billing Manager</option>
                          <option>System Admin</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-xs text-gray-400 block mb-1">Account Status</label>
                        <select
                          value={currentUser.status}
                          onChange={(e) => setCurrentUser({...currentUser, status: e.target.value})}
                          className="w-full bg-[#0B1B47] border border-blue-900/60 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-blue-400"
                        >
                          <option>Active</option>
                          <option>Inactive</option>
                        </select>
                      </div>
                    </div>
                    <div className="flex justify-end gap-3 pt-4">
                      <button
                        type="button"
                        onClick={() => setIsEditModalOpen(false)}
                        className="border border-gray-700 hover:bg-gray-800 text-gray-300 px-4 py-2 rounded-lg text-xs transition cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-xs transition cursor-pointer"
                      >
                        Save Changes
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= DELETE CONFIRMATION MODAL ================= */}
        {isDeleteModalOpen && userToDelete && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
            <div className="bg-[#131926] border border-red-500/30 rounded-2xl w-full max-w-sm p-6 shadow-2xl relative">
              {/* Icon */}
              <div className="flex justify-center mb-4">
                <div className="w-14 h-14 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center">
                  <span className="text-2xl">🗑️</span>
                </div>
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-white text-center mb-1">Delete User?</h3>
              <p className="text-xs text-gray-400 text-center mb-1">
                Are you sure you want to delete
              </p>
              <p className="text-sm font-semibold text-red-400 text-center mb-1">{userToDelete.name}</p>
              <p className="text-[11px] text-gray-500 text-center mb-6">{userToDelete.email}</p>

              <p className="text-[11px] text-amber-400/80 text-center bg-amber-500/5 border border-amber-500/20 rounded-lg px-3 py-2 mb-6">
                ⚠️ This action cannot be undone.
              </p>

              {/* Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={cancelDeleteUser}
                  className="flex-1 border border-gray-700 hover:bg-gray-800 text-gray-300 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDeleteUser}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2.5 rounded-xl text-xs font-bold transition cursor-pointer shadow-lg shadow-red-500/20"
                >
                  Yes, Delete
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================= VIEW 5: SETTINGS ================= */}
        {activeTab === 'settings' && (
          <form onSubmit={handleSaveSettings} className="space-y-6 max-w-3xl animate-fadeIn font-sans">
            
            <div className="bg-[#131926] p-6 rounded-2xl border border-gray-800/40 space-y-4">
              <h3 className="font-semibold text-sm uppercase tracking-wider text-gray-300">AI Model Configurations</h3>
              
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-gray-400">
                  <span>Temperature (Creativity/Precision)</span>
                  <span className="text-blue-400 font-semibold">{settings.temperature}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={settings.temperature}
                  onChange={(e) => setSettings({...settings, temperature: parseFloat(e.target.value)})}
                  className="w-full accent-blue-500 cursor-pointer h-1.5 bg-gray-800 rounded-lg"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs text-gray-400">
                  <span>Max Response Length (Tokens)</span>
                  <span className="text-blue-400 font-semibold">{settings.maxTokens}</span>
                </div>
                <input
                  type="range"
                  min="64"
                  max="2048"
                  step="64"
                  value={settings.maxTokens}
                  onChange={(e) => setSettings({...settings, maxTokens: parseInt(e.target.value)})}
                  className="w-full accent-blue-500 cursor-pointer h-1.5 bg-gray-800 rounded-lg"
                />
              </div>

              <div>
                <label className="text-xs text-gray-400 block mb-1">Base System Prompt Instruction</label>
                <textarea
                  rows="3"
                  value={settings.systemPrompt}
                  onChange={(e) => setSettings({...settings, systemPrompt: e.target.value})}
                  className="w-full bg-[#0B1B47] border border-blue-900/60 rounded-xl p-3 text-xs text-white outline-none focus:border-blue-400 resize-none"
                ></textarea>
              </div>
            </div>

            <div className="bg-[#131926] p-6 rounded-2xl border border-gray-800/40 space-y-4">
              <h3 className="font-semibold text-sm uppercase tracking-wider text-gray-300">Functional Features</h3>
              
              <div className="flex items-center justify-between border-b border-gray-855 pb-3">
                <div>
                  <h4 className="text-xs font-semibold text-gray-200 font-medium">NLP Sentiment Analysis</h4>
                  <p className="text-[10px] text-gray-500">Automatically flag negative/angry customers for human agent priority.</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.sentimentAnalysis}
                  onChange={(e) => setSettings({...settings, sentimentAnalysis: e.target.checked})}
                  className="w-4 h-4 accent-blue-500 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between border-b border-gray-855 pb-3">
                <div>
                  <h4 className="text-xs font-semibold text-gray-200 font-medium">Auto-Transfer Queue</h4>
                  <p className="text-[10px] text-gray-500">Instantly forward ticket to human representative if AI confidence falls below 80%.</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.autoTransfer}
                  onChange={(e) => setSettings({...settings, autoTransfer: e.target.checked})}
                  className="w-4 h-4 accent-blue-500 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between pb-1">
                <div>
                  <h4 className="text-xs font-semibold text-gray-200 font-medium">Compliance Audit Logging</h4>
                  <p className="text-[10px] text-gray-500">Log dialogue parameters and responses to decentralized audit nodes.</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.auditLogging}
                  onChange={(e) => setSettings({...settings, auditLogging: e.target.checked})}
                  className="w-4 h-4 accent-blue-500 cursor-pointer"
                />
              </div>
            </div>

            <div className="bg-[#131926] p-6 rounded-2xl border border-gray-800/40 space-y-3">
              <h3 className="font-semibold text-sm uppercase tracking-wider text-gray-300">Workspace Authorization</h3>
              <div>
                <label className="text-xs text-gray-400 block mb-1">Aether Private Access Token</label>
                <div className="flex gap-2">
                  <input
                    type={showKey ? "text" : "password"}
                    value={settings.apiKey}
                    onChange={(e) => setSettings({...settings, apiKey: e.target.value})}
                    className="flex-1 bg-[#0B1B47] border border-blue-900/60 rounded-xl px-3.5 py-2 text-xs text-white outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKey(!showKey)}
                    className="border border-gray-700 hover:bg-gray-800 text-gray-300 px-4 rounded-xl text-xs transition cursor-pointer font-semibold"
                  >
                    {showKey ? "Hide" : "Show"}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-8 py-3 rounded-xl text-xs transition cursor-pointer"
              >
                Save configurations
              </button>
            </div>

          </form>
        )}

        {showToast && (
          <div className="absolute bottom-6 right-6 bg-emerald-500 text-black font-semibold text-xs px-5 py-3 rounded-xl shadow-lg flex items-center gap-2 animate-bounce border border-emerald-400">
            <span>✓</span> Settings Saved Successfully!
          </div>
        )}

      </main>
    </div>
  );
}
