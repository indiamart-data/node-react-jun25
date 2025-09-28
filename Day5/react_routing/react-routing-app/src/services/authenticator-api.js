const url = process.env.REACT_APP_TOKEN_URL;

const authenticatorApi = {
    isAuthenticated: false,
    login: function (uname, pwd) {
        let data = `username=${uname}&password=${pwd}`;

        return new Promise((resolve, reject) => {
            let fData = {
                method: "POST",
                headers: {
                    "content-type": "application/x-www-form-urlencoded"
                },
                body: data
            };

            fetch(url, fData).then((response) => {
                response.json().then((data) => {
                    if (data.success) {
                        sessionStorage.setItem('im_access_token', data.token);
                        this.isAuthenticated = true;
                        resolve("Login Success");
                    } else {
                        reject(data.mesage);
                    }
                }).catch((err) => {
                    reject("Parsing Error");
                })
            }).catch((err) => {
                reject("Communication Error");
            });
        });
    },

    getToken: function() {
        return sessionStorage.getItem('im_access_token');
    }
};

export default authenticatorApi;