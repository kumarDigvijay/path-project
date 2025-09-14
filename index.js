const express = require('express');
const app = express();
const port = 3000;
const path = require('path')

app.use(express.static(path.join(__dirname, 'public')))

app.get('/', (req, res) => {
    // const filePath = 'users/newfolder/doc.pdf'
    // console.log('baseName:' + path.basename(filePath));
    // console.log('dirname:' + path.dirname(filePath));
    // console.log('extname:' + path.extname(filePath));

    // const parsed = path.parse(filePath)
    // console.log(parsed);
    // res.send('path module')

    // const fullPath = path.join(__dirname, 'public', 'images', 'avtar.jpg')
    // console.log(fullPath);

    // const absolutePath = path.resolve('public','image.jpeg')
    // console.log(absolutePath);

});

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});