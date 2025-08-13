const {connectDb } = require('./db/db.connect')
connectDb()
const Book = require('./models/books.models')
const express = require('express')
const app = express()
const PORT = 3000 || process.env.PORT
app.use(express.json())
const cors = require("cors");
app.use(cors());

// create new data book
async function createBook(bookData){
    try{
        const newBook =  new Book(bookData)
        const savedBook =  await newBook.save()
        return savedBook

    }catch(error){
           console.log("an error occured : " , error)
    }
  }

  app.post('/books' ,  async (req,res)=>{
      try{
        const newBoook =  await createBook(req.body)
               if(newBoook){
                res.send(newBoook)
               }
            }catch(error){
          res.status(500).json({ error :"fail to create new book data"})
         }})

// get all data book         
async function getAllBooks(){
    try{
        const Books = await Book.find()
         return Books

}  catch(error){
        console.log("The error is  : ", error  )
}
}  


app.get('/books' ,async (req,res)=>{
  try{

          const allBooks = await getAllBooks()
          if(allBooks.length >0){
            res.send(allBooks)
          }

    }catch(error){
         res.status(500).json({error: "failed to get all books"})
    }
      
})
 // get books by title
 async function getBookByTitle(bookTitle){
    try{
        const Books = await Book.findOne({ title : bookTitle })
         return Books

}  catch(error){
        console.log("The error is  : ", error  )
}


} 
app.get('/books/:title' ,async (req,res)=>{
  try{

          const Books = await getBookByTitle(req.params.title)
          if(Books){
            res.send(Books)
          }else{
            res.status(404).json({error: "the book you provided not found"})
          }

    }catch(error){
         res.status(500).json({error: "failed to get the book"})
    }
      
})
// get book by auther 
 async function getBookByAuthor(bookAuthor){
    try{
        const Books = await Book.findOne({ author : bookAuthor })
         return Books

}  catch(error){
        console.log("The error is  : ", error  )
}
 }
app.get('/books/author/:author' ,async (req,res)=>{
  try{

          const Books = await getBookByAuthor(req.params.author)
          if(Books){
            res.send(Books)
          }else{
            res.status(404).json({error: "the book you provided not found"})
          }

    }catch(error){
         res.status(500).json({error: "failed to get the book"})
    }
      
})
// get all the books with businness genre

 async function getAllBookByGenre(genreType){
    try{
        const Books = await Book.find({ genre : genreType })
         return Books

}  catch(error){
        console.log("The error is  : ", error  )
}
 }
app.get('/books/genre/:genre' ,async (req,res)=>{
  try{

          const Books = await getAllBookByGenre(req.params.genre)
          if(Books.length >0){
            res.send(Books)
          }else{
            res.status(404).json({error: "the book you provided not found"})
          }

    }catch(error){
         res.status(500).json({error: "failed to get the book"})
    }
      
})
// get all the books with release year 

 async function getAllBookWithReleaseYear(realeasedYearOfBook){
    try{
        const Books = await Book.find({ publishedYear : realeasedYearOfBook })
         return Books

}  catch(error){
        console.log("The error is  : ", error  )
}
 }
app.get('/books/release/:year' ,async (req,res)=>{
  try{

          const Books = await getAllBookWithReleaseYear(req.params.year)
          if( Books.length > 0 ){
            res.send(Books)
          }else{
            res.status(404).json({error: "the books you provided not found"})
          }

    }catch(error){
         res.status(500).json({error: "failed to get the book"})
    }
      
})

// update the book 
async function updateBook (bookId ,dataToUpdate ){
        try{

            const Books = await Book.findByIdAndUpdate(bookId ,dataToUpdate ,{new:true})
            return Books

        }catch(error){
             throw error
        }
}

app.post('/books/:bookId', async(req,res)=>{
      try {

        
        const BooksUpdate = await  updateBook(req.params.bookId , req.body)
        if(BooksUpdate){
            res.status(200).json({message : "Book data updated successfully" , book : BooksUpdate })
        }else{
            res.status(404).json({error : "book not found"})
        }
        
      } catch (error) {
         res.status(500).json({error : "failed to update book"})
      }
} )

// update the book by findOneAndUpdate()
async function updateBookByTitle ( titleOfBook ,dataToUpdate ){
        try{

            const Books = await Book.findOneAndUpdate({title : titleOfBook },dataToUpdate ,{new:true})
            return Books

        }catch(error){
            throw error
        }
}

app.post('/books/update/:bookTitle', async(req,res)=>{
      try {

        
        const BooksUpdate = await  updateBookByTitle(req.params.bookTitle , req.body)
        if(BooksUpdate){
            res.status(200).json({message : "Book data updated successfully" , book : BooksUpdate })
        }else{
            res.status(404).json({error : "book not found"})
        }
        
      } catch (error) {
         res.status(500).json({error : "failed to update book"})
      }
} ) 

// delete Book 

async function deletebook ( bookId){
        try{

            const Books = await Book.findByIdAndDelete(bookId)
            return Books

        }catch(error){
            throw error
        }
}

app.delete('/books/:bookId', async(req,res)=>{
      try {

        
        const BooksDelete = await  deletebook(req.params.bookId)
        if(BooksDelete){
            res.status(200).json({message : "Book data Deleted successfully" , book : BooksDelete })
        }else{
            res.status(404).json({error : "book not found"})
        }
        
      } catch (error) {
         res.status(500).json({error : "failed to Delete book"})
      }
} ) 


app.listen(PORT,()=>{
   console.log(`server is running on port ${PORT}`)
})

