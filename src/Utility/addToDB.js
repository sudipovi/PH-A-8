const getInstalledApp = () => {
  const storedAppSTR = localStorage.getItem("installed-apps");

  if (storedAppSTR) {
    const storedBookData = JSON.parse(storedAppSTR);
    return storedBookData;
  } else {
    return [];
  }
};

const addToStoredDB = (id) => {
  const storedAppData = getInstalledApp();

  if (storedAppData.indexOf(id)) {
    console.log("Hello");
    alert("App already installed");
  } else {
    storedAppData.push(id);
    const data = JSON.stringify(storedAppData);
    localStorage.setItem("installed-apps", data);
  }
};

export { addToStoredDB };
