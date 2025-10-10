const getInstalledApp = () => {
  const storedAppSTR = localStorage.getItem("installedApps");

  if (storedAppSTR) {
    const storedAppData = JSON.parse(storedAppSTR);
    return storedAppData;
  } else {
    return [];
  }
};

const addToStoredDB = (id) => {
  const storedAppData = getInstalledApp();

  if (storedAppData.includes(id)) {
    console.log("Hello");
    alert("App already installed");
  } else {
    storedAppData.push(id);
    const data = JSON.stringify(storedAppData);
    localStorage.setItem("installedApps", data);
  }
};

export { addToStoredDB, getInstalledApp };
