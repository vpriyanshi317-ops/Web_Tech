 const API_KEY = "w3GDN8bq6j6jJWXmELl4AJNnZno82gzMs5PDPK0f208VtDNwa4vESD5S";

        

        async function searchImages() {

            const query =
                document.getElementById("searchInput").value;

            fetchImages(query);

        }

        

        function loadCategory(category) {

            fetchImages(category);

        }

        

        async function fetchImages(query) {

            const response = await fetch(

                `https://api.pexels.com/v1/search?query=${query}&per_page=20`,

                {
                    headers: {
                        Authorization: API_KEY
                    }
                }

            );

            const data = await response.json();

            const imagesDiv =
                document.getElementById("images");

            imagesDiv.innerHTML = "";

            data.photos.forEach(photo => {

                const card =
                    document.createElement("div");

                card.classList.add("image-card");

                card.innerHTML = `

          <img src="${photo.src.large}" />

        `;

                imagesDiv.appendChild(card);

            });

        }

        

        fetchImages("Nature");