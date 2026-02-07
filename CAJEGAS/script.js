  const defaultSettings = {
      username: "New User",
      notifications: true,
      theme: "system",
      privacy: "private"
  };

  // Now we have an array of different users
  const users = [
      { username: "Sora", theme: "blue", notifications: true },
      { username: "Kairi", theme: "white", notifications: false },
      { username: "Riku", theme: "blue", privacy: "public" }
  ];

  let currentIndex = 0;

  function mergeProfile() {
      // Pick the current user from the list
      const userUploadedData = users[currentIndex];

      // The Spread Merge (Defaults + Specific User)
      const finalProfile = {
          ...defaultSettings,
          ...userUploadedData
      };
 q
      // Update the UI
      document.getElementById('username').innerText = finalProfile.username;
      document.getElementById('theme').innerText = `Theme: ${finalProfile.theme}`;
      document.getElementById('privacy').innerText = `Privacy: ${finalProfile.privacy}`;
      document.getElementById('notifs').innerText = `Notifications: ${finalProfile.notifications ? 'On' : 'Off'}`;

      // Update Styles based on theme
      const card = document.getElementById('card');
      if (finalProfile.theme === "blue") {
          card.style.backgroundColor = "#a4c1eb";
          card.style.color = "white";
      } else {
          card.style.backgroundColor = "white";
          card.style.color = "#1f2937";
      }

      // Move to the next user for the next click
      currentIndex = (currentIndex + 1) % users.length;
  }