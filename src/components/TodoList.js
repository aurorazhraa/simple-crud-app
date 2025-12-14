import React, { useState, useEffect } from 'react';

// --- Local Storage Logic ---
const getInitialTodos = () => {
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
};

function TodoList() {
    // State untuk menyimpan daftar tugas (diinisialisasi dari Local Storage)
    const [todos, setTodos] = useState(getInitialTodos);
    // State untuk input teks tugas baru
    const [newTodo, setNewTodo] = useState('');
    // State untuk menyimpan ID tugas yang sedang diedit
    const [editingId, setEditingId] = useState(null);
    // State untuk menyimpan teks tugas yang sedang diedit
    const [editingText, setEditingText] = useState('');

    // **Effect Hook: Menyimpan data ke Local Storage**
    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos));
    }, [todos]); // Berjalan setiap kali state 'todos' berubah

    // **C (Create): Menambahkan Tugas Baru**
    const addTodo = () => {
        if (newTodo.trim() === '') return;

        const newTodoItem = {
            id: Date.now(), // ID unik
            text: newTodo.trim(),
        };

        setTodos(prevTodos => [...prevTodos, newTodoItem]);
        setNewTodo('');
    };

    // **D (Delete): Menghapus Tugas**
    const deleteTodo = (id) => {
        setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
    };

    // **U (Update): Memulai Edit**
    const startEdit = (todo) => {
        setEditingId(todo.id);
        setEditingText(todo.text);
    };

    // **U (Update): Menyimpan Perubahan Edit**
    const saveEdit = (id) => {
        setTodos(prevTodos => 
            prevTodos.map(todo => 
                todo.id === id ? { ...todo, text: editingText.trim() } : todo
            )
        );
        setEditingId(null);
        setEditingText('');
    };

    // **Tampilan komponen**
    return (
        <div className="todo-container">
            {/* Gaya Penulisan: Judul Ramah */}
            <h1>Atur Prioritasmu, Aurora!</h1>

            <div className="input-group">
                <input
                    type="text"
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)}
                    // Gaya Penulisan: Placeholder Mengundang
                    placeholder="Tulis tugasnya disini!"
                />
                {/* Gaya Penulisan: Tombol Aksi */}
                <button onClick={addTodo}>Tambahkan Tugas</button>
            </div>

            {/* R (Read): Daftar Tugas */}
            <ul className="todo-list">
                {todos.map(todo => (
                    <li key={todo.id} className="todo-item">
                        {editingId === todo.id ? (
                            // Mode Edit
                            <div className="edit-mode">
                                <input
                                    type="text"
                                    value={editingText}
                                    onChange={(e) => setEditingText(e.target.value)}
                                />
                                {/* Gaya Penulisan: Tombol Save */}
                                <button onClick={() => saveEdit(todo.id)} className="save-btn">Beress!</button>
                            </div>
                        ) : (
                            // Mode Tampil
                            <>
                                <span className="todo-text">{todo.text}</span>
                                <div className="actions">
                                    {/* Gaya Penulisan: Tombol Edit */}
                                    <button onClick={() => startEdit(todo)} className="edit-btn">Ubah</button>
                                    {/* Gaya Penulisan: Tombol Delete */}
                                    <button onClick={() => deleteTodo(todo.id)} className="delete-btn">Singkirkan</button>
                                </div>
                            </>
                        )}
                    </li>
                ))}
            </ul>
            
            {/* Pesan saat daftar kosong */}
            {todos.length === 0 && (
                 <p className="empty-message">Santai sejenak! Waktunya tambahkan yang baru di atas!</p>
            )}

        </div>
    );
}

export default TodoList;