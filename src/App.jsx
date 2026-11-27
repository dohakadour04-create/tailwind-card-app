import React, { useState } from 'react';
import Card from './components/Card';

const App = () => {

  const [darkMode, setDarkMode] = useState(false);

  const [newCard, setNewCard] = useState({
    title: '',
    description: '',
    buttonText: '',
    imageUrl: ''
});

const [imagePreview, setImagePreview] = useState('');

const handleCardInputChange = (event) => {
    const { name, value } = event.target;

    setNewCard((previousCard) => ({
        ...previousCard,
        [name]: value
    }));
};

const handleImageChange = (event) => {
    const file = event.target.files[0];

    if (file) {
        setNewCard((previousCard) => ({
            ...previousCard,
            imageUrl: URL.createObjectURL(file)
        }));

        setImagePreview(URL.createObjectURL(file));
    }
};

const handleAddCard = (event) => {
    event.preventDefault();

    if (
        !newCard.title.trim() ||
        !newCard.description.trim() ||
        !newCard.buttonText.trim() ||
        !newCard.imageUrl.trim()
    ) {
        alert('Please fill in all fields.');
        return;
    }

    setCardData((previousCards) => [
        ...previousCards,
        newCard
    ]);

    setNewCard({
        title: '',
        description: '',
        buttonText: '',
        imageUrl: ''
    });

    setImagePreview('');
};

    const [cardData, setCardData] = useState([
    {
        title: "React Development",
        description: "Learn how to build web applications with React and Tailwind CSS.",
        buttonText: "Learn More",
        imageUrl: "/Images/React.jpg"    
    },
    {
        title: "Tailwind CSS Mastery",
        description: "Master the art of rapid UI development with Tailwind CSS.",
        buttonText: "Explore",
        imageUrl: "/Images/Tailwind.jpg"    
      }
]);

    return (
          <div className={darkMode
              ? "dark min-h-screen bg-gray-900 text-white p-4"
              : "min-h-screen bg-white text-gray-900 p-4"
          }>

            <h1 className="text-3xl font-bold text-center mb-8">
                My Card Application
            </h1>

            <form onSubmit={handleAddCard} className="max-w-md mx-auto mb-8 p-6 bg-gray-100 rounded-lg">

            <h2 className="text-xl font-bold mb-4">
                Add a New Card
            </h2>

            <input
                type="text"
                name="title"
                placeholder="Card title"
                value={newCard.title}
                onChange={handleCardInputChange}
                className="w-full p-2 mb-3 border rounded" />

            <textarea
                name="description"
                placeholder="Card description"
                value={newCard.description}
                onChange={handleCardInputChange}
                className="w-full p-2 mb-3 border rounded" />

            <input
                type="text"
                name="buttonText"
                placeholder="Button text"
                value={newCard.buttonText}
                onChange={handleCardInputChange}
                className="w-full p-2 mb-3 border rounded" />

            <input
                type="file"
                accept="image/*"
                onChange={handleImageChange} />

                {imagePreview && (
            <div className="mt-3">
                <p className="mb-2">Image Preview:</p>

                <img
                    src={imagePreview}
                    alt="Selected preview"
                    className="w-32 h-32 object-cover rounded" />
            </div>
        )}

            <button
                type="submit"
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" >
                Add Card
            </button>

        </form>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="bg-gray-700 hover:bg-gray-900 text-white font-bold py-2 px-4 rounded mb-6" >
              {darkMode ? 'Light Mode ☀️' : 'Dark Mode 🌙'}
          </button>

            <div className="flex flex-wrap justify-center">

                {cardData.map((card, index) => (
                    <Card key={index} {...card} />
                ))}

            </div>

        </div>
    );
};

export default App;