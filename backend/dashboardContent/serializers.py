from rest_framework import serializers
from dashboardContent.models import Category, SubCategory, MainMenu, SubMenu, Content


class SubCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = SubCategory
        fields = '__all__'


class MainMenuSerializer(serializers.ModelSerializer):
    class Meta:
        model = MainMenu
        fields = '__all__'


class SubMenuSerializer(serializers.ModelSerializer):
    class Meta:
        model = SubMenu
        fields = '__all__'


class ContentSerializer(serializers.ModelSerializer):

    class Meta:
        model = Content
        fields = '__all__'




class CategorySerializer(serializers.ModelSerializer):
    subCategories = serializers.SerializerMethodField(read_only=True)
    mainMenus = serializers.SerializerMethodField(read_only=True)
    subMenus = serializers.SerializerMethodField(read_only=True)
    contents = serializers.SerializerMethodField(read_only=True)

    class Meta:
        model = Category
        fields = [
            '_id', 'name_en', 'name_fa',
            'subCategories', 'mainMenus', 'subMenus', 'contents'
        ]

    def get_subCategories(self, obj):
        subcategories = obj.subcategory_set.all()
        return SubCategorySerializer(subcategories, many=True).data

    def get_mainMenus(self, obj):
        # Traverse from MainMenu through SubCategory to Category
        mainmenus = MainMenu.objects.filter(subCategory__category=obj)
        return MainMenuSerializer(mainmenus, many=True).data

    def get_subMenus(self, obj):
        # Traverse from SubMenu through MainMenu -> SubCategory -> Category
        submenus = SubMenu.objects.filter(mainMenu__subCategory__category=obj)
        return SubMenuSerializer(submenus, many=True).data

    def get_contents(self, obj):
        # Get all content related via SubMenu -> MainMenu -> SubCategory -> Category
        contents = Content.objects.filter(subMenu__mainMenu__subCategory__category=obj)
        return ContentSerializer(contents, many=True).data