import Main from './components/main.jsx';
import Navbar from './components/Navbar.jsx';
import Notes from './components/Notes.jsx';
import LoginModal from './components/Login.jsx';
import { useState } from 'react';

const App = () => {
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [task, setTask] = useState([]);

  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const submitHandler = (e) => {
    e.preventDefault();
    if (!title.trim() || !text.trim()) {
      alert('Please fill both Title and Note');
      return;
    }
    setTask([...task, { title, text }]);
    setTitle('');
    setText('');
  };

  const deleteHandler = (index) => {
    setTask(task.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Navbar
        user={user}
        openLogin={setShowLogin}
        logout={() => setUser(null)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <h1 className="text-2xl font-bold mt-6 mb-2 px-6 text-[#0E9594]">Create Notes</h1>

      <Main
        title={title}
        text={text}
        setTitle={setTitle}
        setText={setText}
        onSubmit={submitHandler}
      />

      <h1 className="text-2xl font-bold mt-6 px-6 text-[#0E9594]">My Notes</h1>

      <div className="flex flex-wrap gap-4 px-6 py-4">
        {task
          .filter(item =>
            item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.text.toLowerCase().includes(searchQuery.toLowerCase())
          )
          .map((item, index) => (
            <Notes
              key={index}
              title={item.title}
              text={item.text}
              onDelete={() => deleteHandler(index)}
            />
          ))}
      </div>

      {showLogin && (
        <LoginModal
          close={() => setShowLogin(false)}
          setUser={setUser}
        />
      )}
    </div>
  );
};

export default App;
