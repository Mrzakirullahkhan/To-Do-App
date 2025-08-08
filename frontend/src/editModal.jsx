import React, { useState, useEffect } from 'react';
import axios from 'axios';

function EditModal({ task, onClose, refreshData }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    useEffect(() => {
        if (task) {
            setTitle(task.title || '');
            setDescription(task.description || '');
        }
    }, [task]);

    const editHandler = async () => {
        try {
            await axios.put(`http://localhost:8000/api/data/edit/${task._id}`, {
                title,
                description
            });
            refreshData();
            onClose();
        } catch (error) {
            console.log("Failed while editing the task", error);
        }
    };

    if (!task) return null;

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50 animate-fadeIn">
            {/* Modal Box */}
            <div className="bg-white p-6 rounded-2xl shadow-2xl w-full max-w-lg transform transition-all scale-95 hover:scale-100">
                {/* Header */}
                <div className="flex justify-between items-center border-b pb-3 mb-4">
                    <h2 className="text-2xl font-bold text-gray-800">✏️ Edit Task</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-red-500 transition"
                        title="Close"
                    >
                        ✖
                    </button>
                </div>

                {/* Title Input */}
                <div className="mb-4">
                    <label className="block mb-1 font-medium text-gray-700">Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
                        placeholder="Enter new title"
                    />
                </div>

            
                <div className="mb-4">
                    <label className="block mb-1 font-medium text-gray-700">Description</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 h-28 resize-none focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
                        placeholder="Enter new description"
                    ></textarea>
                </div>

             
                <div className="flex justify-end gap-3 pt-2">
                    <button
                        className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                        onClick={onClose}
                    >
                        Cancel
                    </button>
                    <button
                        onClick={editHandler}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                    >
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
}

export default EditModal;
