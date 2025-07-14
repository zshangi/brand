
from rest_framework.response import Response
from rest_framework.decorators import api_view
from .models import Category
from .serializers import CategorySerializer
from rest_framework.response import Response
from .models import SubCategory, MainMenu, SubMenu, Content
from .serializers import SubCategorySerializer, MainMenuSerializer, SubMenuSerializer, ContentSerializer


@api_view(['GET'])
def get_all_categories(request):
    categories = Category.objects.all()
    serializer = CategorySerializer(categories, many=True)
    return Response(serializer.data)




@api_view(['GET'])
def get_subcategory_data(request, pk):
    try:
        # Get the subCategory by ID
        sub_category = SubCategory.objects.get(_id=pk)

        # Get related category
        category = sub_category.category

        # Get all mainMenus under this subCategory
        main_menus = MainMenu.objects.filter(subCategory=sub_category)

        # Get all subMenus where mainMenu is in the above list
        sub_menus = SubMenu.objects.filter(mainMenu__in=main_menus)

        # Get all content where subMenu is in the above list
        contents = Content.objects.filter(subMenu__in=sub_menus)

        # Serialize all data
        return Response({
            "category": {
                "_id": category._id,
                "name_en": category.name_en,
                "name_fa": category.name_fa,
                "mainMenus": MainMenuSerializer(main_menus, many=True).data,
                "subMenus": SubMenuSerializer(sub_menus, many=True).data,
                "contents": ContentSerializer(contents, many=True).data,
            },
            "subCategory": SubCategorySerializer(sub_category).data
        })

    except SubCategory.DoesNotExist:
        return Response({"error": "SubCategory not found"}, status=404)