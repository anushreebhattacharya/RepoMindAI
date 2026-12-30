const {ChromaClient}=require('chromadb')

const Chroma=new ChromaClient({
    path:process.env.CHROMA_URL

})

const getCollection=async()=>{
    try{
      const collection= await Chroma.getOrCreateCollection({
        name:"codebase_collection"
      })
      console.log("ChromaDB Collection Connected Successfully");
      return collection
    }catch(error){
      console.log("ChromaDB Connection Error:", error.message);
      throw error;
    }
}

module.exports = {
    chroma,
    getCollection
};