import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import postsData from '../../data/posts.json';
import Navbar from '../layout/Navbar';
import Footer from '../layout/Footer';

const BlogArticle = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPost = () => {
      try {
        const foundPost = postsData.find(p => p.id.toString() === id);
        
        if (!foundPost) {
          setError('Post not found');
          return;
        }

        // Set document title
        document.title = `${foundPost.title} — SAIRIFY ENTERPRISES`;
        
        // Simulate loading delay for better UX
        const timer = setTimeout(() => {
          setPost(foundPost);
          setLoading(false);
        }, 300);

        return () => clearTimeout(timer);
      } catch (err) {
        console.error('Error loading blog post:', err);
        setError('Failed to load the blog post. Please try again later.');
        setLoading(false);
      }
    };

    fetchPost();

    // Cleanup function
    return () => {
      document.title = 'SAIRIFY ENTERPRISES';
    };
  }, [id]);

  if (loading) {
    return (
      <div className="loading-container" style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '50vh'
      }}>
        <div className="loading-spinner">Loading...</div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <main id="main" className="container section" tabIndex="-1">
        <div className="error-message" style={{
          textAlign: 'center',
          padding: '2rem',
          backgroundColor: '#ffebee',
          color: '#c62828',
          borderRadius: '4px',
          margin: '2rem 0'
        }}>
          <h2>Post Not Found</h2>
          <p>The requested blog post could not be found.</p>
          <Link to="/blog" className="btn btn-primary mt-16" style={{
            display: 'inline-block',
            marginTop: '1rem'
          }}>
            Back to Blog
          </Link>
        </div>
      </main>
    );
  }

  return (
    <>
      {/* <Navbar /> */}
      <main id="main" className="container section" tabIndex="-1">
        <article className="blog-article">
          <h1 className="article-title">{post.title}</h1>
          <p className="article-meta">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </p>
          
          <div className="article-image">
            <img 
              src="/src/assets/maxler.png"
              alt={post.title}
              className="img-fluid"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = '/src/assets/maxler.png';
              }}
            />
          </div>
          
          <div className="article-content mt-16">
            <p>{post.excerpt}</p>
            {/* Add more content here if available in your post data */}
            <p>This is a sample blog post content. In a real application, this would be the full content of your blog post.</p>
            
            <div className="article-actions mt-16">
              <Link to="/blog" className="btn btn-secondary">
                ← Back to Blog
              </Link>
            </div>
          </div>
        </article>
      </main>
      {/* <Footer /> */}
    </>
  );
};

// Format date to a more readable format
const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-US', options);
};

export default BlogArticle;
