import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Plus, Edit, Trash2, LogOut, Eye, User } from 'lucide-react';
import { blogStorage } from '@/services/blogStorage';
import { BlogPost } from '@/types/blog';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  const [adminEmail, setAdminEmail] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check authentication
    const isAuthenticated = localStorage.getItem('admin_authenticated');
    const email = localStorage.getItem('admin_email');
    
    if (!isAuthenticated) {
      navigate('/admin/login');
      return;
    }
    
    if (email) {
      setAdminEmail(email);
    }
    
    loadPosts();
  }, [navigate]);

  const loadPosts = async () => {
    setLoading(true);
    const allPosts = await blogStorage.getAdminPosts();
    setPosts(allPosts);
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    await blogStorage.deletePost(id);
    await loadPosts();
    setShowDeleteConfirm(null);
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_authenticated');
    localStorage.removeItem('admin_email');
    navigate('/admin/login');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <nav className="bg-primary text-primary-foreground shadow-lg">
        <div className="container mx-auto px-4 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="font-heading text-xl font-bold">WovenMonk Admin Panel</h1>
              <div className="flex items-center gap-2 mt-1">
                <User className="w-3 h-3 opacity-70" />
                <p className="text-xs opacity-70">{adminEmail}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Link
                to="/admin/blog/new"
                className="flex items-center gap-2 px-4 py-2 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition-colors"
              >
                <Plus className="w-4 h-4" />
                New Post
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Stats Overview */}
      <div className="container mx-auto px-4 lg:px-8 py-8">
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-card rounded-lg p-6 border border-border">
            <h3 className="text-sm font-medium text-muted-foreground">Total Posts</h3>
            <p className="text-3xl font-bold text-primary mt-2">{posts.length}</p>
          </div>
          <div className="bg-card rounded-lg p-6 border border-border">
            <h3 className="text-sm font-medium text-muted-foreground">Published</h3>
            <p className="text-3xl font-bold text-green-600 mt-2">
              {posts.filter(p => p.status === 'published').length}
            </p>
          </div>
          <div className="bg-card rounded-lg p-6 border border-border">
            <h3 className="text-sm font-medium text-muted-foreground">Drafts</h3>
            <p className="text-3xl font-bold text-yellow-600 mt-2">
              {posts.filter(p => p.status === 'draft').length}
            </p>
          </div>
        </div>

        {/* Posts Table */}
        <div className="bg-card rounded-lg shadow-sm border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-secondary">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Title
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Author
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Published
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {posts.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">
                      No blog posts yet. Click "New Post" to create your first post!
                    </td>
                  </tr>
                ) : (
                  posts.map((post) => (
                    <tr key={post.id} className="hover:bg-secondary/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-foreground">{post.title}</div>
                        <div className="text-xs text-muted-foreground mt-1 font-mono">{post.slug}</div>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{post.author}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-2 py-1 text-xs rounded-full ${
                          post.status === 'published' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {post.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{formatDate(post.publishedAt)}</td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <Link
                            to={`/blog/${post.slug}`}
                            target="_blank"
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="View Post"
                          >
                            <Eye className="w-4 h-4" />
                          </Link>
                          <Link
                            to={`/admin/blog/edit/${post.id}`}
                            className="p-2 text-accent hover:bg-accent/10 rounded-lg transition-colors"
                            title="Edit Post"
                          >
                            <Edit className="w-4 h-4" />
                          </Link>
                          <button
                            onClick={() => setShowDeleteConfirm(post.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete Post"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card rounded-lg p-6 max-w-sm mx-4">
            <h3 className="text-lg font-semibold mb-4">Confirm Delete</h3>
            <p className="text-muted-foreground mb-6">
              Are you sure you want to delete this blog post? This action cannot be undone.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowDeleteConfirm(null)}
                className="px-4 py-2 border border-border rounded-lg hover:bg-secondary transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(showDeleteConfirm)}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;