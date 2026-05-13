import { useState } from 'react';
import { MessageCircle, Heart, Send, User, ChevronDown, Hash, Filter } from 'lucide-react';
import { mockPosts, mockComments } from '../data/mockData';
import { formatTimeAgo } from '../utils/helpers';
import { Post, Comment } from '../types';

const CommunityPage = () => {
  const [posts, setPosts] = useState<Post[]>(mockPosts);
  const [comments, setComments] = useState<Comment[]>(mockComments);
  const [newPostContent, setNewPostContent] = useState('');
  const [newCommentContent, setNewCommentContent] = useState('');
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const [showComments, setShowComments] = useState<string[]>([]);

  const handleCreatePost = () => {
    if (!newPostContent.trim()) return;
    
    const newPost: Post = {
      id: `p${Date.now()}`,
      user_id: 'current-user',
      user: {
        id: 'current-user',
        email: 'current@example.com',
        name: '当前用户',
        avatar_url: '',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      content: newPostContent,
      likes_count: 0,
      created_at: new Date().toISOString(),
      liked: false,
    };
    
    setPosts([newPost, ...posts]);
    setNewPostContent('');
  };

  const handleLike = (postId: string) => {
    setPosts(posts.map((post) => {
      if (post.id === postId) {
        return {
          ...post,
          liked: !post.liked,
          likes_count: post.liked ? post.likes_count - 1 : post.likes_count + 1,
        };
      }
      return post;
    }));
  };

  const handleCreateComment = () => {
    if (!newCommentContent.trim() || !selectedPostId) return;
    
    const newComment: Comment = {
      id: `cm${Date.now()}`,
      post_id: selectedPostId,
      user_id: 'current-user',
      user: {
        id: 'current-user',
        email: 'current@example.com',
        name: '当前用户',
        avatar_url: '',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      content: newCommentContent,
      created_at: new Date().toISOString(),
    };
    
    setComments([newComment, ...comments]);
    setNewCommentContent('');
  };

  const toggleComments = (postId: string) => {
    if (showComments.includes(postId)) {
      setShowComments(showComments.filter((id) => id !== postId));
    } else {
      setShowComments([...showComments, postId]);
    }
  };

  const getPostComments = (postId: string) => {
    return comments.filter((comment) => comment.post_id === postId);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">学习社区</h1>
          <p className="text-gray-600 mt-2">与其他学习者交流分享</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-start space-x-4">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <User size={20} className="text-blue-600" />
            </div>
            <div className="flex-1">
              <textarea
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                placeholder="分享你的学习心得或问题..."
                className="w-full p-4 border border-gray-200 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                rows={3}
              />
              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-gray-400 hover:text-blue-500 transition-colors">
                    <Hash size={20} />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-blue-500 transition-colors">
                    <Filter size={20} />
                  </button>
                </div>
                <button
                  onClick={handleCreatePost}
                  disabled={!newPostContent.trim()}
                  className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2 disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  <Send size={18} />
                  <span>发布</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {posts.map((post) => (
            <div key={post.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <User size={20} className="text-gray-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="font-semibold text-gray-800">{post.user?.name}</span>
                      <span className="text-sm text-gray-400">·</span>
                      <span className="text-sm text-gray-400">{formatTimeAgo(post.created_at)}</span>
                    </div>
                    <p className="text-gray-700 whitespace-pre-wrap">{post.content}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-6 mt-4 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center space-x-2 transition-colors ${
                      post.liked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
                    }`}
                  >
                    <Heart size={18} fill={post.liked ? 'currentColor' : 'none'} />
                    <span className="text-sm">{post.likes_count}</span>
                  </button>
                  <button
                    onClick={() => {
                      toggleComments(post.id);
                      setSelectedPostId(post.id);
                    }}
                    className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition-colors"
                  >
                    <MessageCircle size={18} />
                    <span className="text-sm">{getPostComments(post.id).length} 评论</span>
                  </button>
                </div>
              </div>

              {showComments.includes(post.id) && (
                <div className="bg-gray-50 border-t border-gray-100 p-4">
                  <div className="space-y-4">
                    {getPostComments(post.id).map((comment) => (
                      <div key={comment.id} className="flex items-start space-x-3">
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                          <User size={16} className="text-gray-600" />
                        </div>
                        <div className="flex-1 bg-white rounded-lg p-3">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="font-medium text-sm text-gray-800">{comment.user?.name}</span>
                            <span className="text-xs text-gray-400">{formatTimeAgo(comment.created_at)}</span>
                          </div>
                          <p className="text-sm text-gray-700">{comment.content}</p>
                        </div>
                      </div>
                    ))}

                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <User size={16} className="text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <input
                          type="text"
                          value={selectedPostId === post.id ? newCommentContent : ''}
                          onChange={(e) => setNewCommentContent(e.target.value)}
                          placeholder="写下你的评论..."
                          className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                              e.preventDefault();
                              setSelectedPostId(post.id);
                              handleCreateComment();
                            }
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CommunityPage;
