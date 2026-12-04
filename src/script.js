// Navigation
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");

    const isOpen = !mobileMenu.classList.contains("hidden");

    menuBtn.setAttribute("aria-expanded", isOpen);
    menuBtn.textContent = isOpen ? "✕" : "☰";
});

// Home page - Change food
document.addEventListener("DOMContentLoaded", () => {
    const heroFoodButton = document.getElementById("changeFood");
    const heroFoods = document.querySelectorAll(".food");

    let heroFoodCurrent = 0;
    let heroFoodChanging = false;

    heroFoods.forEach((food, index) => {
        food.classList.remove(
            "hidden",
            "opacity-0",
            "opacity-100",
            "scale-95",
            "scale-100",
            "rotate-0",
            "rotate-2",
            "-rotate-2"
        );

        if (index === 0) {
            food.classList.add(
                "opacity-100",
                "scale-100",
                "rotate-0"
            );
        } else {
            food.classList.add(
                "opacity-0",
                "scale-95",
                "-rotate-2"
            );
        }
    });

    if (heroFoodButton) {
        heroFoodButton.addEventListener("click", () => {
            if (heroFoodChanging || heroFoods.length < 2) return;

            heroFoodChanging = true;

            const oldFood = heroFoods[heroFoodCurrent];
            const nextFood = (heroFoodCurrent + 1) % heroFoods.length;
            const newFood = heroFoods[nextFood];

            newFood.classList.remove(
                "opacity-100",
                "scale-100",
                "rotate-0",
                "-rotate-2"
            );

            newFood.classList.add(
                "opacity-0",
                "scale-95",
                "rotate-2"
            );

            void newFood.offsetHeight;

            oldFood.classList.remove(
                "opacity-100",
                "scale-100",
                "rotate-0"
            );

            oldFood.classList.add(
                "opacity-0",
                "scale-95",
                "-rotate-2"
            );

            requestAnimationFrame(() => {
                newFood.classList.remove(
                    "opacity-0",
                    "scale-95",
                    "rotate-2"
                );

                newFood.classList.add(
                    "opacity-100",
                    "scale-100",
                    "rotate-0"
                );
            });

            setTimeout(() => {
                heroFoodCurrent = nextFood;
                heroFoodChanging = false;
            }, 700);
        });
    }
});
// Home page - Food category cards
const foodCards = document.querySelectorAll(".category-card");

foodCards.forEach((card) => {
    card.addEventListener("click", () => {
        foodCards.forEach((item) => {
            const image = item.querySelector(".food-image");
            const title = item.querySelector(".food-title");
            const description = item.querySelector(".food-description");
            const info = item.querySelector(".food-info");

            item.style.backgroundColor = "#faf9f5";

            if (image) {
                image.classList.remove(
                    "w-52",
                    "h-52",
                    "sm:w-56",
                    "sm:h-56",
                    "lg:w-64",
                    "lg:h-64"
                );

                image.classList.add(
                    "w-28",
                    "h-28",
                    "sm:w-32",
                    "sm:h-32",
                    "lg:w-40",
                    "lg:h-40"
                );
            }

            if (title) {
                title.classList.remove("text-white");
                title.classList.add("text-gray-400");
            }

            if (description) {
                description.classList.remove("text-white");
                description.classList.add("text-gray-400");
            }

            if (info) {
                info.classList.remove(
                    "max-h-20",
                    "opacity-100"
                );

                info.classList.add(
                    "max-h-0",
                    "opacity-0"
                );
            }
        });

        card.style.backgroundColor = "#0B1F3A";

        const image = card.querySelector(".food-image");
        const title = card.querySelector(".food-title");
        const description = card.querySelector(".food-description");
        const info = card.querySelector(".food-info");

        if (image) {
            image.classList.remove(
                "w-28",
                "h-28",
                "sm:w-32",
                "sm:h-32",
                "lg:w-40",
                "lg:h-40"
            );

            image.classList.add(
                "w-52",
                "h-52",
                "sm:w-56",
                "sm:h-56",
                "lg:w-64",
                "lg:h-64"
            );
        }

        if (title) {
            title.classList.remove("text-gray-400");
            title.classList.add("text-white");
        }

        if (description) {
            description.classList.remove("text-gray-400");
            description.classList.add("text-white");
        }

        if (info) {
            info.classList.remove(
                "max-h-0",
                "opacity-0"
            );

            info.classList.add(
                "max-h-20",
                "opacity-100"
            );
        }
    });
});


// Home page - Food stories
const foodImage = document.getElementById("foodImage");
const foodContent = document.getElementById("foodContent");
const foodTitle = document.getElementById("foodTitle");
const foodDescription = document.getElementById("foodDescription");
const foodStepText = document.getElementById("foodStepText");
const nextFood = document.getElementById("nextFood");
const progressDots = document.querySelectorAll(".progress-dot");

const foodStories = [
    {
        image: "images/img (1).png",
        title: "It Starts Here",
        description:
            "Every great dish begins with passion, skill, and carefully selected ingredients. Our kitchen is where the journey begins."
    },
    {
        image: "images/img (2).png",
        title: "Fresh Ingredients",
        description:
            "Fresh ingredients bring every recipe to life. Each one is carefully chosen to create the perfect balance of flavor."
    },
    {
        image: "images/img (3).png",
        title: "Made With Skill",
        description:
            "Behind every beautiful dish is patience, creativity, and skill. Our chefs turn simple ingredients into something special."
    }
];

let currentFood = 0;
let isChanging = false;

function changeFood() {
    if (isChanging) return;

    isChanging = true;

    foodImage.classList.remove(
        "opacity-100",
        "translate-x-0"
    );

    foodImage.classList.add(
        "opacity-0",
        "-translate-x-8"
    );

    foodContent.classList.remove(
        "opacity-100",
        "translate-x-0"
    );

    foodContent.classList.add(
        "opacity-0",
        "-translate-x-8"
    );

    setTimeout(() => {
        currentFood++;

        if (currentFood >= foodStories.length) {
            currentFood = 0;
        }

        const story = foodStories[currentFood];

        foodImage.src = story.image;
        foodTitle.textContent = story.title;
        foodDescription.textContent = story.description;
        foodStepText.textContent = `0${currentFood + 1} / 03`;

        progressDots.forEach((dot, index) => {
            if (index === currentFood) {
                dot.classList.remove("bg-white/30");
                dot.classList.add("bg-white");
            } else {
                dot.classList.remove("bg-white");
                dot.classList.add("bg-white/30");
            }
        });

        foodImage.classList.remove("-translate-x-8");
        foodImage.classList.add("translate-x-8");

        foodContent.classList.remove("-translate-x-8");
        foodContent.classList.add("translate-x-8");

        void foodImage.offsetWidth;

        foodImage.classList.remove(
            "opacity-0",
            "translate-x-8"
        );

        foodImage.classList.add(
            "opacity-100",
            "translate-x-0"
        );

        foodContent.classList.remove(
            "opacity-0",
            "translate-x-8"
        );

        foodContent.classList.add(
            "opacity-100",
            "translate-x-0"
        );

        setTimeout(() => {
            isChanging = false;
        }, 700);
    }, 700);
}

nextFood.addEventListener("click", changeFood);

// Menu page - Opening animation
const menuItems = document.querySelectorAll(".menu-item");
const menuImageFrame = document.getElementById("menuImageFrame");
const menuHeroImage = document.getElementById("menuHeroImage");
const exploreMenuBtn = document.getElementById("exploreMenuBtn");

window.addEventListener("load", () => {
    menuItems.forEach((item, index) => {
        setTimeout(() => {
            item.classList.remove(
                "opacity-0",
                "translate-y-8"
            );

            item.classList.add(
                "opacity-100",
                "translate-y-0",
                "transition-all",
                "duration-1000",
                "ease-out"
            );
        }, 250 + index * 180);
    });

    setTimeout(() => {
        menuImageFrame.classList.remove(
            "opacity-0",
            "scale-95"
        );

        menuImageFrame.classList.add(
            "opacity-100",
            "scale-100",
            "transition-all",
            "duration-[1200ms]",
            "ease-out"
        );
    }, 450);

    setTimeout(() => {
        menuHeroImage.classList.add("scale-105");
    }, 800);
});

if (exploreMenuBtn) {
    exploreMenuBtn.addEventListener("click", () => {
        const nextSection = document.getElementById("menuCategories");

        if (nextSection) {
            nextSection.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
}


// Menu page - Category navigation
const menuCategories = document.querySelectorAll(".menu-category");

menuCategories.forEach((category) => {
    category.addEventListener("click", () => {
        menuCategories.forEach((item) => {
            item.classList.remove(
                "active",
                "bg-[#111827]",
                "text-[#0B1F3A]"
            );

            item.classList.add(
                "border",
                "border-white/15",
                "text-white/70"
            );
        });

        category.classList.remove(
            "border",
            "border-white/15",
            "text-white/70"
        );

        category.classList.add(
            "active",
            "bg-[#111827]",
            "text-[#0B1F3A]"
        );

        const selectedCategory = category.dataset.category;

        console.log("Selected category:", selectedCategory);
    });
});


// Menu page - Featured dish
const viewFeaturedDish = document.getElementById("viewFeaturedDish");

if (viewFeaturedDish) {
    viewFeaturedDish.addEventListener("click", () => {
        const menuItems = document.getElementById("menuItems");

        if (menuItems) {
            menuItems.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
}



// Menu page - Menu filtering
const menuButtons = document.querySelectorAll(".menu-category");
const menuCards = document.querySelectorAll(".food-card");
const menuGrid = document.getElementById("foodMenuGrid");
const menuTitle = document.getElementById("menuItemsTitle");
const menuDescription = document.getElementById("menuItemsDescription");
const menuItemsSection = document.getElementById("menuItems");

const menuContent = {
    all: {
        title: "All Dishes",
        description:
            "Explore everything from Foodies favorites to sweet endings and refreshing drinks."
    },
    starters: {
        title: "Starters",
        description:
            "Small bites to start your meal with something delicious."
    },
    burgers: {
        title: "Burgers",
        description:
            "Juicy burgers made for serious cravings."
    },
    pizza: {
        title: "Pizza",
        description:
            "Fresh dough, bold toppings and plenty of flavor."
    },
    rice: {
        title: "Rice & Bowls",
        description:
            "Comforting rice dishes and flavorful bowls."
    },
    desserts: {
        title: "Desserts",
        description:
            "A sweet ending to a good meal."
    },
    drinks: {
        title: "Drinks",
        description:
            "Fresh and refreshing drinks to complete your meal."
    }
};

function prepareCard(card) {
    card.classList.add(
        "opacity-0",
        "translate-y-8"
    );
}

function revealCard(card, index) {
    setTimeout(() => {
        card.classList.remove(
            "opacity-0",
            "translate-y-8"
        );

        card.classList.add(
            "transition-all",
            "duration-700",
            "ease-out"
        );
    }, index * 100);
}

const menuFoodCards = document.querySelectorAll(".food-card");
const foodCardStyleBgc = "#D8B15A";

menuFoodCards.forEach((card) => {
    card.addEventListener("click", function () {
        menuFoodCards.forEach((item) => {
            item.style.backgroundColor = "#faf9f5";
        });

        card.style.backgroundColor = foodCardStyleBgc;
    });
});

function showMenu(category) {
    menuGrid.classList.remove("hidden");

    menuTitle.textContent = menuContent[category].title;
    menuDescription.textContent = menuContent[category].description;

    menuCards.forEach((card) => {
        card.classList.add("hidden");

        card.classList.remove(
            "opacity-100",
            "translate-y-0"
        );

        card.classList.add(
            "opacity-0",
            "translate-y-8"
        );
    });

    const selectedCards = [];

    menuCards.forEach((card) => {
        if (
            category === "all" ||
            card.dataset.category === category
        ) {
            card.classList.remove("hidden");
            selectedCards.push(card);
        }
    });

    selectedCards.forEach((card, index) => {
        revealCard(card, index);
    });

    menuButtons.forEach((button) => {
        button.classList.remove(
            "active",
            "bg-[#111827]",
            "text-[#0B1F3A]"
        );

        button.classList.add(
            "border",
            "border-white/15",
            "text-white/70"
        );
    });

    const activeButton = document.querySelector(
        `.menu-category[data-category="${category}"]`
    );

    if (activeButton) {
        activeButton.classList.add(
            "active",
            "border-[#D8B15A]",
            "text-[#D8B15A]"
        );
    }

    menuItemsSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}
menuButtons.forEach((button) => {
   button.addEventListener("click", () => {
        const category = button.dataset.category;

        showMenu(category);    });
});
const orderButtons = document.querySelectorAll(".food-order-button");
orderButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
        event.stopPropagation();

        const foodName = button.dataset.food || "this dish";

        console.log(`Order requested: ${foodName}`);
    });
});

// Customer reviews - Favorite dish reveal
document.querySelectorAll("#customerReviews .favorite-dish").forEach((button) => {
    button.addEventListener("click", () => {
        const card = button.closest(".review-card") ||
            button.closest("article");

        const imageBox = card.querySelector(".dish-image");
        const arrow = button.querySelector(".dish-arrow");

        const isOpen = button.getAttribute("aria-expanded") === "true";

        button.setAttribute("aria-expanded", String(!isOpen));

        if (isOpen) {
            imageBox.classList.remove(
                "max-h-96",
                "opacity-100",
                "mt-4"
            );

            imageBox.classList.add(
                "max-h-0",
                "opacity-0",
                "mt-0"
            );

            arrow.classList.remove("rotate-180");
        } else {
            imageBox.classList.remove(
                "max-h-0",
                "opacity-0",
                "mt-0"
            );

            imageBox.classList.add(
                "max-h-96",
                "opacity-100",
                "mt-4"
            );

            arrow.classList.add("rotate-180");
        }
    });
});

// Contact form
const contactForm = document.getElementById("contact-form");
const contactStatus = document.getElementById("contact-status");

if (contactForm && contactStatus) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        contactStatus.textContent =
            "Thank you for contacting Foodies! This is a demo form; your message has not been sent.";

        contactStatus.classList.remove("hidden");
        contactForm.reset();
    });
}


// Booking form
const bookingForm = document.getElementById("bookingForm");
const bookingDate = document.getElementById("bookingDate");
const bookingMessage = document.getElementById("bookingMessage");

bookingDate.min = new Date().toLocaleDateString("en-CA");

bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    bookingMessage.textContent =
        "Thanks! Your booking details have been entered. Please contact the restaurant to confirm your reservation.";
});
