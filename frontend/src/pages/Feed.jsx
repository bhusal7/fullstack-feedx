import React, { useState, useEffect } from 'react'
import axios from 'axios'

const Feed = () => {
    const [posts, setPosts] = useState([
        {
            _id: "1",
            image: "bhusal.jpg",
            caption: "Beautiful Image"
        }
    ])

    useEffect(() => {
        axios.get("http://localhost:3000/posts")
            .then((res) => {
                setPosts(res.data.posts)

            })
    }, [])

    return (
        <section className="feed_section">
            {
                posts.length > 0 ? (
                    posts.map((post) => (
                        <div key={post._id} className="post-card">
                            <img src={post.image} alt={post.caption} />
                            <p>{post.caption}</p>
                        </div>
                    ))
                ) : (
                    <h1>No Post Available</h1>
                )
            }
        </section>
    )
}

export default Feed