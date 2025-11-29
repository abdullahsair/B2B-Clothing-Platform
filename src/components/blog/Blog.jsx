import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import postsData from '../../data/posts.json';

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Set document title
    document.title = 'Blog — SAIRIFY ENTERPRISES';
    
    // Simulate loading delay for better UX
    const timer = setTimeout(() => {
      try {
        // Use the imported JSON data directly
        setPosts(postsData);
      } catch (err) {
        console.error('Error loading blog posts:', err);
        setError('Failed to load blog posts. Please try again later.');
      } finally {
        setLoading(false);
      }
    }, 500); // Small delay to show loading state

    // Cleanup function
    return () => {
      clearTimeout(timer);
      document.title = 'SAIRIFY ENTERPRISES';
    };
  }, []);

  // Format date to a more readable format
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  if (loading) {
    return (
      <main id="main" className="container section" tabIndex="-1">
        <h1>Blog</h1>
        <div className="loading">Loading blog posts...</div>
      </main>
    );
  }

  if (error) {
    return (
      <main id="main" className="container section" tabIndex="-1">
        <h1>Blog</h1>
        <div className="error-message" style={{
          padding: '1rem',
          backgroundColor: '#ffebee',
          color: '#c62828',
          borderRadius: '4px',
          textAlign: 'center',
          marginTop: '2rem'
        }}>
          {error}
        </div>
      </main>
    );
  }

  return (
    <main id="main" className="container section" tabIndex="-1">
      <h1>Blog</h1>
      <div id="posts" className="grid grid-3 mt-16">
        {posts.length > 0 ? (
          posts.map((post) => (
            <article key={post.id} className="category-card">
              <Link 
                to={`/blog/${post.id}`}
                className="card-link"
                aria-label={`Read more about ${post.title}`}
              >
                <div className="card-media">
                  <img 
                    src="/src/assets/maxler.png" 
                    alt={post.title}
                    className="card-img"
                    loading="lazy"
                    onError={(e) => {
                      e.target.onerror = null; // Prevent infinite loop
                      e.target.src = '/src/assets/maxler.png'; // Fallback to the same image
                    }}
                  />
                </div>
                <div className="card-body">
                  <time className="card-date" dateTime={post.date}>
                    {formatDate(post.date)}
                  </time>
                  <h2 className="card-title h4">{post.title}</h2>
                  <p className="card-excerpt">{post.excerpt}</p>
                  <span className="card-link-text">Read more</span>
                </div>
              </Link>
            </article>
          ))
        ) : (
          <div className="no-posts">No blog posts available.</div>
        )}
      </div>
    </main>
  );
};

export default Blog;
