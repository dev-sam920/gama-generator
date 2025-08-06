 
        document.addEventListener('DOMContentLoaded', function() {
            const jokeDisplay = document.getElementById('jokeDisplay');
            const generateBtn = document.getElementById('generateBtn');
            const loading = document.getElementById('loading');
            const emoji = document.querySelector('.emoji');
            
            // Array of random emojis
            const emojis = ['😂', '🤣', '😆', '😅', '🤪', '😄', '🤭', '😁'];
            
            // Array of jokes
            const jokes = [
                "Why don't scientists trust atoms? Because they make up everything!",
                "Did you hear about the mathematician who's afraid of negative numbers? He'll stop at nothing to avoid them!",
                "Why don't skeletons fight each other? They don't have the guts!",
                "I'm reading a book about anti-gravity. It's impossible to put down!",
                "Why did the scarecrow win an award? Because he was outstanding in his field!",
                "What do you call a fake noodle? An impasta!",
                "How do you organize a space party? You planet!",
                "Why did the bicycle fall over? Because it was two-tired!",
                "What's the best thing about Switzerland? I don't know, but the flag is a big plus!",
                "How do you make a tissue dance? Put a little boogie in it!",
                "Why don't eggs tell jokes? They'd crack each other up!",
                "What do you call a bear with no teeth? A gummy bear!",
                "Why couldn't the leopard play hide and seek? Because he was always spotted!",
                "What's orange and sounds like a parrot? A carrot!",
                "Why did the golfer bring two pairs of pants? In case he got a hole in one!",
                "What do you call a fish wearing a bowtie? Sofishticated!",
                "How do you catch a squirrel? Climb a tree and act like a nut!",
                "Why don't scientists trust atoms? Because they make up everything!",
                "What did one wall say to the other wall? I'll meet you at the corner!",
                "Why did the tomato turn red? Because it saw the salad dressing!"
            ];
            
            // Function to get a random joke
            function getRandomJoke() {
                return jokes[Math.floor(Math.random() * jokes.length)];
            }
            
            // Function to get a random emoji
            function getRandomEmoji() {
                return emojis[Math.floor(Math.random() * emojis.length)];
            }
            
            // Generate joke on button click
            generateBtn.addEventListener('click', function() {
                // Show loading
                jokeDisplay.style.display = 'none';
                loading.style.display = 'block';
                
                // Simulate loading delay
                setTimeout(function() {
                    // Get and display random joke
                    jokeDisplay.textContent = getRandomJoke();
                    
                    // Change emoji
                    emoji.textContent = getRandomEmoji();
                    
                    // Hide loading and show joke
                    loading.style.display = 'none';
                    jokeDisplay.style.display = 'block';
                    
                    // Add animation class
                    jokeDisplay.classList.add('animate__animated', 'animate__fadeIn');
                    
                    // Remove animation class after animation completes
                    setTimeout(function() {
                        jokeDisplay.classList.remove('animate__animated', 'animate__fadeIn');
                    }, 1000);
                    
                }, 800);
            });
            
            // Generate first joke on page load
            generateBtn.click();
        });
    