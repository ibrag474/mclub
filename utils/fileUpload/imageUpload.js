const fs = require("fs")

class ImageUpload {
    constructor() {
        this.fileDir = '../mclubFiles'
        //check if mclubFiles exist and create directory for advert images
        if (fs.existsSync(this.fileDir)) {
            this.fileDir += '/images'
            if (!fs.existsSync(this.fileDir))
                fs.mkdirSync(this.fileDir)
            this.fileDir += '/advert'
            if (!fs.existsSync(this.fileDir))
                fs.mkdirSync(this.fileDir)
        }
    }

    uploadImages(advertid, files) {
        if (!fs.existsSync(this.fileDir + advertid)) {
            fs.mkdir(this.fileDir + '/' + advertid, err => {
                if (!err) {
                    const imagesDir = this.fileDir + '/' + advertid
                    files.map((file, index) => {
                        fs.writeFile(`${imagesDir}/${index}.jpg`, file, 'base64', err => {
                            if (err) {
                                console.log(err)
                            }
                        })
                    })
                } else {
                    console.log(error)
                }
            });
        }
    }
}

module.exports = {
    ImageUpload
}