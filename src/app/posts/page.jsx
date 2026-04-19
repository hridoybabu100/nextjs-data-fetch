
const getPosts = async() => {
    try{
        const res = await fetch('https://jsonplaceholder.typicode.com/posts');
        return  res.json();

    }
    catch(err){
        throw new Error('faild to fetch data');
    }
}

const PostPage = async () => {

    const posts = await getPosts();

    return (
        <div>
            <h1>All Post Are Cooming... {posts.length}</h1>
        </div>
    );
};

export default PostPage;