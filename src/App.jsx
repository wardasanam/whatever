import React, { useState, useEffect } from 'react';
import { initializeApp } from 'firebase/app';
import { getAnalytics } from "firebase/analytics";
import { 
  getAuth, 
  signInAnonymously, 
  onAuthStateChanged 
} from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  doc, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  deleteDoc 
} from 'firebase/firestore';
import { 
  Trash2, 
  CheckCircle, 
  Circle, 
  Plus, 
  Zap, 
  Meh, 
  Edit3, 
  X, 
  Save, 
  RefreshCcw, 
  Coffee, 
  Music, 
  SkipForward, 
  Volume2, 
  AlertTriangle, 
  Frown, 
  ShieldAlert, 
  Ghost, 
  Smartphone 
} from 'lucide-react';

// --- Firebase Configuration ---
const firebaseConfig = {
  apiKey: "AIzaSyDb7Vor24Hz_CBPMyraiteN2zQUy6xveGM",
  authDomain: "whatever-ef426.firebaseapp.com",
  projectId: "whatever-ef426",
  storageBucket: "whatever-ef426.firebasestorage.app",
  messagingSenderId: "893542385498",
  appId: "1:893542385498:web:9711ea06fe6092127e1563",
  measurementId: "G-F5ZGYSEZK2"
};

let app, analytics, auth, db;
try {
  app = initializeApp(firebaseConfig);
  try { analytics = getAnalytics(app); } catch (e) { console.warn("Analytics skipped"); }
  auth = getAuth(app);
  db = getFirestore(app);
} catch (e) {
  console.error("Firebase Init Error:", e);
}

const appId = 'gen-x-todo-local';

const App = () => {
  const [user, setUser] = useState(null);
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [category, setCategory] = useState('Life');
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState('');
  const [quote, setQuote] = useState("Whatever. Nevermind.");
  const [trackIndex, setTrackIndex] = useState(0);
  const [error, setError] = useState(null);
  const [errorType, setErrorType] = useState(null);

  const categories = ['Life', 'Grunge', 'Corporate', 'Existential'];
  const mixtapes = [
    { title: "Smells Like Apathy", artist: "Nirvana-ish", color: "#00ffff" },
    { title: "Black Hole Sun-day", artist: "Sound-garden-adjacent", color: "#ff00ff" },
    { title: "Jeremy's List", artist: "Pearl Jam-ming", color: "#ffff00" },
    { title: "Disarm the Alarm", artist: "Smashing Task-kins", color: "#00ff41" }
  ];

  const cynicalQuotes = [
    "Whatever. Nevermind.",
    "Oh well, whatever, nevermind.",
    "I'm so tired of being tired.",
    "Reality is a crutch for people who can't handle drugs.",
    "Is it 1994 yet?",
    "Sell out while you still can.",
    "Middle age is just a lot of sighing.",
    "I'm not lazy, I'm just highly unmotivated."
  ];

  useEffect(() => {
    const initAuth = async () => {
      if (!auth) return;
      try {
        await signInAnonymously(auth);
      } catch (err) {
        console.error("Auth Error:", err);
        setErrorType(err.code);
        if (err.code === 'auth/configuration-not-found') {
          setError("ANONYMOUS_AUTH_DISABLED: Enable 'Anonymous' in Firebase Console > Authentication > Sign-in method.");
        } else if (err.code === 'auth/admin-restricted-operation') {
          setError("ADMIN_RESTRICTED: Add your domain to 'Authorized Domains' in Firebase Console.");
        } else {
          setError(err.message || "Failed to connect.");
        }
      }
    };
    initAuth();
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (u) setError(null);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user || !db) return;
    const todosCollection = collection(db, 'artifacts', appId, 'users', user.uid, 'todos'); 
    const unsubscribe = onSnapshot(todosCollection, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setTodos(docs.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)));
    }, (err) => {
      console.error("Firestore Error:", err);
      if (err.code !== 'permission-denied') setError("Cloud storage error.");
    });
    return () => unsubscribe();
  }, [user]);

  useEffect(() => {
    const interval = setInterval(() => {
      setQuote(cynicalQuotes[Math.floor(Math.random() * cynicalQuotes.length)]);
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  const addTodo = async (e) => {
    e.preventDefault();
    if (!inputValue.trim() || !user) return;
    try {
      const todosCollection = collection(db, 'artifacts', appId, 'users', user.uid, 'todos');
      await addDoc(todosCollection, {
        text: inputValue,
        completed: false,
        category: category,
        priority: Math.random() > 0.8 ? 'urgent' : 'meh',
        createdAt: Date.now()
      });
      setInputValue('');
    } catch (err) { console.error(err); }
  };

  const toggleTodo = async (todo) => {
    if (!user) return;
    const todoRef = doc(db, 'artifacts', appId, 'users', user.uid, 'todos', todo.id);
    await updateDoc(todoRef, { completed: !todo.completed });
  };

  const deleteTodo = async (id) => {
    if (!user) return;
    const todoRef = doc(db, 'artifacts', appId, 'users', user.uid, 'todos', id);
    await deleteDoc(todoRef);
  };

  const startEditing = (todo) => {
    setEditingId(todo.id);
    setEditValue(todo.text);
  };

  const saveEdit = async () => {
    if (!editingId || !user || !editValue.trim()) {
      setEditingId(null);
      return;
    }
    try {
      const todoRef = doc(db, 'artifacts', appId, 'users', user.uid, 'todos', editingId);
      await updateDoc(todoRef, { text: editValue });
      setEditingId(null);
    } catch (err) { 
      console.error(err);
      setEditingId(null);
    }
  };

  const clearCompleted = async () => {
    if (!user) return;
    const completedOnes = todos.filter(t => t.completed);
    for (const todo of completedOnes) {
      await deleteTodo(todo.id);
    }
  };

  const activeTasks = todos.filter(t => !t.completed);
  const completedTasks = todos.filter(t => t.completed);
  const completionRate = todos.length > 0 ? (completedTasks.length / todos.length) * 100 : 0;
  const activeVibe = mixtapes[trackIndex];

  const TaskItem = ({ todo }) => (
    <div className={`group border-2 p-4 transition-all ${todo.completed ? 'bg-[#121212] border-gray-800 opacity-40 grayscale blur-[0.2px]' : 'bg-[#252525] border-[#333] hover:border-[#00ffff]'}`}>
      <div className="flex items-start gap-4">
        <button onClick={() => toggleTodo(todo)} className={todo.completed ? 'text-gray-700' : 'text-[#00ffff] hover:text-[#ff00ff]'}>
          {todo.completed ? <CheckCircle size={24} /> : <Circle size={24} />}
        </button>
        <div className="flex-1">
          {editingId === todo.id ? (
            <div className="flex gap-2">
              <input 
                autoFocus
                className="bg-black border border-[#00ffff] text-white p-2 w-full focus:outline-none"
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
              />
              <button onClick={saveEdit} className="text-[#00ff41] hover:scale-110"><Save size={20} /></button>
              <button onClick={() => setEditingId(null)} className="text-red-500 hover:scale-110"><X size={20} /></button>
            </div>
          ) : (
            <div className="flex flex-col">
              <span className={`text-lg font-bold leading-tight ${todo.completed ? 'line-through text-gray-700' : 'text-gray-200'}`}>{todo.text}</span>
              <div className="flex gap-3 mt-1">
                <span className="text-[9px] text-[#00ffff] uppercase font-bold italic tracking-wider opacity-60">[{todo.category}]</span>
                {todo.priority === 'urgent' && !todo.completed && (
                  <span className="text-[9px] text-[#ff00ff] font-black animate-pulse flex items-center gap-1">
                    <AlertTriangle size={10} /> MUST DO
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
        {!todo.completed && editingId !== todo.id && (
          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button onClick={() => startEditing(todo)} className="text-gray-500 hover:text-white"><Edit3 size={18} /></button>
            <button onClick={() => deleteTodo(todo.id)} className="text-gray-500 hover:text-red-500"><Trash2 size={18} /></button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#00ff41] font-mono p-4 md:p-8 flex flex-col items-center selection:bg-[#ff00ff] selection:text-white transition-colors duration-1000">
      
      {error && (
        <div className="fixed inset-0 bg-black/95 z-[100] flex items-center justify-center p-6 text-center">
          <div className="max-w-xl bg-[#1e1e1e] border-4 border-red-600 p-8 shadow-[15px_15px_0px_0px_#400] relative overflow-hidden">
            <Frown className="mx-auto mb-4 text-red-600 animate-bounce" size={64} />
            <h2 className="text-3xl font-black italic text-red-600 mb-2 uppercase tracking-tighter">Auth Bummer</h2>
            <p className="text-gray-300 font-bold mb-6">{error}</p>
            <button onClick={() => window.location.reload()} className="w-full bg-red-600 text-white px-6 py-3 font-black italic">RETRY CONNECTION</button>
          </div>
        </div>
      )}

      <div className="max-w-2xl w-full bg-[#1e1e1e] border-4 border-[#333] p-6 relative overflow-hidden shadow-[8px_8px_0px_0px_#000,12px_12px_0px_0px_#222]">
        
        <div className="absolute top-0 right-0 p-2 opacity-30 hover:opacity-100 transition-opacity z-10">
          <div className="flex items-center gap-2 bg-black border border-[#444] p-2 text-[10px]">
             <Music size={12} />
             <div className="flex flex-col">
               <span className="text-white uppercase">{activeVibe.title}</span>
               <span className="text-gray-500 italic">{activeVibe.artist}</span>
             </div>
             <button onClick={() => setTrackIndex((trackIndex + 1) % mixtapes.length)} className="ml-2 hover:text-white"><SkipForward size={14} /></button>
          </div>
        </div>

        <header className="mb-6 border-b-4 border-[#ff00ff] pb-4 flex flex-col md:flex-row justify-between items-start md:items-end">
          <div>
            <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter text-[#ff00ff] drop-shadow-[3px_3px_0px_#00ffff]">WHATEVER.</h1>
            <p className="text-xs mt-2 text-gray-500 uppercase tracking-[0.3em] font-bold underline decoration-[#00ffff]">Cloud Archive v3.8</p>
          </div>
          <div className="mt-4 md:mt-0 text-right">
             <div className="text-[10px] uppercase text-gray-400 mb-1">Status: <span style={{ color: activeVibe.color }}>{completionRate === 100 ? 'SELL OUT' : 'AUTHENTIC'}</span></div>
             <div className="w-48 h-4 bg-black border border-[#333] relative overflow-hidden"><div className="h-full transition-all duration-1000" style={{ width: `${completionRate}%`, backgroundColor: activeVibe.color }}></div></div>
          </div>
        </header>

        <div className="mb-8 p-4 bg-black border-2 border-dashed border-[#444] relative group">
          <span className="absolute -top-3 left-4 bg-[#1e1e1e] px-2 text-[10px] text-[#ff00ff] font-bold italic">GEN-X VIBE CHECK</span>
          <p className="italic text-gray-400 group-hover:text-[#00ffff] transition-colors font-medium">"{quote}"</p>
        </div>

        <form onSubmit={addTodo} className="space-y-4 mb-10">
          <div className="flex flex-col md:flex-row gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Record a burden..."
              className="flex-1 bg-[#0f0f0f] border-2 border-[#444] p-4 text-white focus:outline-none focus:border-[#00ffff] placeholder:text-gray-700 text-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            />
            <button type="submit" disabled={!user} className="bg-[#ff00ff] hover:bg-[#d000d0] text-white px-8 py-4 font-black italic border-2 border-black active:translate-y-1 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all disabled:opacity-50">ADD</button>
          </div>
          <div className="flex flex-wrap gap-3 items-center text-xs">
            {categories.map(cat => (
              <button key={cat} type="button" onClick={() => setCategory(cat)} className={`px-3 py-1 border-2 transition-all ${category === cat ? 'bg-white text-black border-black font-black rotate-1 scale-105' : 'bg-transparent text-gray-400 border-[#333]'}`}>{cat}</button>
            ))}
          </div>
        </form>

        <div className="space-y-8 min-h-[300px]">
          {/* Active Tasks Section */}
          <section>
            <h2 className="text-sm font-black text-[#00ffff] mb-4 uppercase tracking-[0.2em] border-l-4 border-[#00ffff] pl-2">The Burdens ({activeTasks.length})</h2>
            <div className="space-y-3">
              {activeTasks.length === 0 ? (
                <div className="text-center py-10 border-2 border-dashed border-[#222] bg-black/10 flex flex-col items-center">
                  <Smartphone className="mb-3 text-gray-700 animate-pulse" size={32} />
                  <p className="text-[14px] text-gray-600 uppercase tracking-widest font-black leading-none max-w-[220px] italic">
                    Zero burdens? Go scroll until you feel something. 📱🙄💀
                  </p>
                </div>
              ) : (
                activeTasks.map(todo => <TaskItem key={todo.id} todo={todo} />)
              )}
            </div>
          </section>

          {/* Completed Tasks Section */}
          {completedTasks.length > 0 && (
            <section className="pt-6 border-t-2 border-[#222]">
              <h2 className="text-sm font-black text-gray-600 mb-4 uppercase tracking-[0.2em] border-l-4 border-gray-600 pl-2">Sell-Out Archive ({completedTasks.length})</h2>
              <div className="space-y-3">
                {completedTasks.map(todo => <TaskItem key={todo.id} todo={todo} />)}
              </div>
            </section>
          )}
        </div>

        <footer className="mt-10 pt-6 border-t-4 border-double border-[#333] flex flex-wrap justify-between items-center gap-4 text-[10px] text-gray-500 font-bold uppercase tracking-widest">
          <div className="flex items-center gap-2"><Zap size={14} className="text-[#ff00ff]" /> Storage Active</div>
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-1"><Coffee size={12} /> Caffeine: Lvl 11</div>
             <button onClick={clearCompleted} className="hover:text-red-500 underline decoration-dashed transition-colors">Purge Archive</button>
          </div>
        </footer>
      </div>
      <p className="mt-8 text-[10px] text-gray-800 italic text-center max-w-sm">"I'm a loser baby, so why don't you kill me?" — Gen X To-Do v3.8</p>
    </div>
  );
};

export default App;