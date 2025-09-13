
from rest_framework.response import Response
from rest_framework.decorators import api_view
from .models import Category
from .serializers import CategorySerializer
from rest_framework.response import Response
from .models import SubCategory, MainMenu, SubMenu, Content
from .serializers import SubCategorySerializer, MainMenuSerializer, SubMenuSerializer, ContentSerializer
from django.db.models import Q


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
    

@api_view(['GET'])
def search_content(request):
    query = request.GET.get('q', '').strip()
    if not query:
        return Response([])

    # Case-insensitive search in both languages
    contents = Content.objects.filter(
        Q(content_en__icontains=query) | Q(content_fa__icontains=query)
    ).select_related('subMenu', 'subMenu__mainMenu', 'subMenu__mainMenu__subCategory')


    serializer = ContentSerializer(contents, many=True)
    return Response(serializer.data)    


@api_view(['GET'])
def content_by_submenu(request, submenu_id):
    try:
        # 1. Get the specific SubMenu by ID
        submenu = SubMenu.objects.select_related('mainMenu').get(_id=submenu_id)
        
        # 2. Get the mainMenu linked to this submenu
        main_menu = submenu.mainMenu
        
        # 3. Get the subCategory from mainMenu
        sub_category = main_menu.subCategory
        
        # 4. Get the category from subCategory
        category = sub_category.category

        # 5. Get all mainMenus under this subCategory
        main_menus = MainMenu.objects.filter(subCategory=sub_category)

        # 6. Get all subMenus under these mainMenus
        sub_menus = SubMenu.objects.filter(mainMenu__in=main_menus)

        # 7. Get all contents under these subMenus
        contents = Content.objects.filter(subMenu__in=sub_menus)

        # Serialize everything
        return Response({
            "category": CategorySerializer(category).data,
            "subCategory": SubCategorySerializer(sub_category).data,
            "mainMenus": MainMenuSerializer(main_menus, many=True).data,
            "subMenus": SubMenuSerializer(sub_menus, many=True).data,
            "contents": ContentSerializer(contents, many=True).data,
        })

    except SubMenu.DoesNotExist:
        return Response({'error': 'SubMenu not found'}, status=404)
    except Exception as e:
        return Response({'error': str(e)}, status=500)