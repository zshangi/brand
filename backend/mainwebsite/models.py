from django.db import models
from django.utils.text import slugify
from ckeditor.fields import RichTextField  # Import CKEditor field

class Category(models.Model):
    name_en = models.CharField(max_length=255, unique=True,null=True)
    name_fa = models.CharField(max_length=255, unique=True,null=True)
    slug = models.SlugField(unique=True, blank=True, max_length=255)

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name_en)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name_en

class Tag(models.Model):
    name_en = models.CharField(max_length=255, unique=True,null=True)
    name_fa = models.CharField(max_length=255, unique=True,null=True)
    slug = models.SlugField(unique=True, blank=True, max_length=255)

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name_en)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name_en

class BlogPost(models.Model):
    title_en = models.CharField(max_length=255, null=True)
    title_fa = models.CharField(max_length=255, null=True)
    slug = models.SlugField(unique=True, blank=True, max_length=255)
    content_en = RichTextField()  # Rich text editor field
    content_fa = RichTextField()  # Rich text editor field
    image = models.ImageField(upload_to="blog_images/",null=True)  # Blog post image
    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name="blogs")
    tags = models.ManyToManyField(Tag, related_name="blogs")
    typeLang = models.CharField(max_length=2, choices=(('1','En'), ('2','Fa'), ('3','Both')), default = 1)
    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title_en)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title_en



class AlertModal(models.Model):
    id = models.AutoField(primary_key=True, editable=False)
    title_en = models.CharField(max_length=255, null=True)
    title_fa = models.CharField(max_length=255, null=True)
    content_en = RichTextField()  # Rich text editor field
    content_fa = RichTextField()  # Rich text editor field
    image = models.ImageField(upload_to="blog_images/",null=True)  # Blog post image
    created_at = models.DateTimeField(auto_now_add=True)



    def __str__(self):
        return self.title_en
