from django.db import models
from django.utils.text import slugify
from ckeditor.fields import RichTextField  # Import CKEditor field

class Category(models.Model):
    _id = models.AutoField(primary_key=True, editable=False)
    name_en = models.CharField(max_length=255, unique=True,null=True)
    name_fa = models.CharField(max_length=255, unique=True,null=True)

    def __str__(self):
        return self.name_en

class SubCategory(models.Model):
    _id = models.AutoField(primary_key=True, editable=False)
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True,blank=True)
    name_en = models.CharField(max_length=255, unique=True,null=True)
    name_fa = models.CharField(max_length=255, unique=True,null=True)
    color = models.CharField(max_length=100, unique=True,null=True)
    icon = models.CharField(max_length=100, unique=True,null=True)
    hoverIcon = models.CharField(max_length=100, unique=True,null=True)
    title_top_fa =  models.CharField(max_length=2000, unique=True,null=True)
    title_top_en =  models.CharField(max_length=2000, unique=True,null=True)
    button_top_fa =  models.CharField(max_length=2000, unique=True,null=True)
    button_top_en =  models.CharField(max_length=2000, unique=True,null=True)
    button_link = models.CharField(max_length=100, unique=True,null=True)
    content_top_en = RichTextField(null=True,blank=True) 
    content_top_fa = RichTextField(null=True,blank=True)
    attention_title =models.CharField(max_length=200, unique=True,null=True)
    attention_link =models.CharField(max_length=200, unique=True,null=True)
    attention_textlink =models.CharField(max_length=200, unique=True,null=True)

    def __str__(self):
        return self.name_en
    
class MainMenu(models.Model):
    _id = models.AutoField(primary_key=True, editable=False)
    subCategory = models.ForeignKey(SubCategory, on_delete=models.SET_NULL, null=True,blank=True)
    name_en = models.CharField(max_length=255, unique=True,null=True)
    name_fa = models.CharField(max_length=255, unique=True,null=True)


    def __str__(self):
        return self.name_en    

class SubMenu(models.Model):
    _id = models.AutoField(primary_key=True, editable=False)
    mainMenu = models.ForeignKey(MainMenu, on_delete=models.SET_NULL, null=True,blank=True)
    name_en = models.CharField(max_length=255, unique=True,null=True)
    name_fa = models.CharField(max_length=255, unique=True,null=True)

    def __str__(self):
        return self.name_en 
    
class Content(models.Model):
    _id = models.AutoField(primary_key=True, editable=False)
    subMenu = models.ForeignKey(SubMenu, on_delete=models.SET_NULL, null=True,blank=True)
    content_en = RichTextField()  # Rich text editor field
    content_fa = RichTextField()  # Rich text editor field
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.subMenu.name_en
