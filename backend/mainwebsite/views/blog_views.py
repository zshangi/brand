from django.shortcuts import get_object_or_404
from django.http import JsonResponse
from mainwebsite.models import Category, Tag, BlogPost

def category_list(request):
    """Return all categories in the requested language."""
    lang = request.GET.get("lang", "en")  # Default to English
    categories = Category.objects.all().values('id', f'name_{lang}', 'slug')
    return JsonResponse(list(categories), safe=False)

def tag_list(request):
    """Return all tags in the requested language."""
    lang = request.GET.get("lang", "en")
    tags = Tag.objects.all().values('id', f'name_{lang}', 'slug')
    return JsonResponse(list(tags), safe=False)

def blog_list(request):
    """Return all blog posts in the requested language."""
    lang = request.GET.get("lang", "en")
    blogs = BlogPost.objects.all().values(
        'id', f'title_{lang}',f'content_{lang}', 'slug', 'created_at', 'category__name_en', 'category__name_fa','image'
    )
    
    # Rename fields dynamically based on language
    formatted_blogs = []
    for blog in blogs:
        blog["title"] = blog.pop(f"title_{lang}")
        blog["content"] = blog.pop(f"content_{lang}")

        blog["category"] = blog.pop(f"category__name_{lang}")
        formatted_blogs.append(blog)

    return JsonResponse(formatted_blogs, safe=False)

def blog_detail(request, slug):
    """Return details of a single blog post in the requested language."""
    lang = request.GET.get("lang", "en")
    blog = get_object_or_404(BlogPost, slug=slug)

    # Fallback to English if requested language field doesn't exist
    def get_attr(obj, field):
        return getattr(obj, field, getattr(obj, "title_en", "No Title"))

    data = {
        "id": blog.id,
        "title": get_attr(blog, f"title_{lang}"),
        "slug": blog.slug,
        "content": get_attr(blog, f"content_{lang}"),
        "category": get_attr(blog.category, f"name_{lang}"),
        "tags": list(blog.tags.values_list(f"name_{lang}", flat=True)),
        "created_at": blog.created_at,
        "image": blog.image.url if blog.image else None,  # ✅ Use `.url` for full path
    }

    return JsonResponse(data)

