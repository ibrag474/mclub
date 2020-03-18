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
        if (fs.existsSync(`${this.fileDir}/${advertid}`)) {
            const file_Dir = `${this.fileDir}/${advertid}`
            fs.readdir(file_Dir, (err, files) => {
                if (!err) {
                    let photos = files.map(file => {
                        const bitmap = fs.readFileSync(`${file_Dir}/${file}`)
                        return Buffer.from(bitmap).toString('base64')
                    })
                    callback(null, photos)
                } else {
                    console.log(err)
                    callback("Failed to load images.", null)
                }
            })
        } else {
            callback(null, [])
        }
    }

    loadImage(adverts, callback) {
        const advertsImg = adverts.map(advert => {
            const id = advert.advertid
            if (fs.existsSync(`${this.fileDir}/${id}`)) {
                const file_Dir = `${this.fileDir}/${id}`
                const files = fs.readdirSync(file_Dir)
                const bitmap = fs.readFileSync(`${file_Dir}/${files[0]}`)
                return Buffer.from(bitmap).toString('base64')
            } else {
                return null
            }
        })
        callback(advertsImg)
    }

    uploadImages(advertid, files) {
        if (!fs.existsSync(`${this.fileDir}/${advertid}`)) {
            fs.mkdir(this.fileDir + '/' + advertid, err => {
                if (!err) {
                    const imagesDir = this.fileDir + '/' + advertid
                    files.forEach((file, index) => {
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
                    files.forEach(file => {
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

    reorderAdvertImages(advertid, order, callback) {
        if (fs.existsSync(`${this.fileDir}/${advertid}`)) {
            const file_Dir = `${this.fileDir}/${advertid}`
            const files = fs.readdirSync(file_Dir)
            for (let key in order) {
                if (isInteger(parseInt(key)) && isInteger(order[key])) {
                    if (key <= files.length && order[key] <= files.length && order[key] != parseInt(key)) {
                        fs.renameSync(`${key}.jpg`, `${order[key]}.tmp`)
                        fs.renameSync(`${order[key]}.jpg`, `${key}.jpg`)
                        fs.renameSync(`${key}.tmp`, `${key}.jpg`)
                    }
                } else {
                    callback("One of key is not an integer!")
                }
            }
        }
        callback(null)
    }
}

module.exports = {
    ImageManager
}