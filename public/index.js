function getData(url) {
  fetch("/" + url)
    .then(function (response) {
      return response.json(); 
    })
    .then(function (data) {
      return JSON.stringify(data);
    })
    .catch(function (error) {
      alert(error);
    });
}



