const url = process.env.REACT_APP_POST_API_URL;

export const postApi = {
    getAllPosts: function () {
        return new Promise((resolve, reject) => {
            fetch(url).then(response => {
                response.json().then(data => {
                    resolve(data);
                }).catch(err => {
                    reject("Parsing Error....");
                });
            }).catch(err => {
                reject("Communication Error....");
            });
        });
    }
};