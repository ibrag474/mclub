const fs = require("fs")

class ImageManager {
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

    loadImages(advertid, callback) {
        if (!fs.existsSync(this.fileDir + advertid)) {
            fs.readdir(`${this.fileDir}/${advertid}`, (err, files) => {
                if (!err) {

                } else {

                }
            })
        } else {
            return []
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

    deleteImages(advertid) {
        const delDir = `${this.fileDir}/${advertid}`
        fs.readdir(delDir, (err, files) => {
            if (!err) {
                if (files.length > 0) {
                    files.map(file => {
                        fs.unlink(delDir + '/' + file, (err) => {
                            if (!err) {
                                fs.rmdir(delDir, (err) => {
                                    if (err) console.log(err)
                                })
                            } else {
                                console.log(err)
                            }
                        })
                    })
                } else {
                    fs.rmdir(delDir, (err) => {
                        if (err) console.log(err)
                    })
                }
            } else {
                console.log(err)
            }
        })
    }
}

module.exports = {
    ImageManager
}