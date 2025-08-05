--
-- PostgreSQL database dump
--

-- Dumped from database version 13.0
-- Dumped by pg_dump version 13.0

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

ALTER TABLE ONLY public.token_blacklist_outstandingtoken DROP CONSTRAINT token_blacklist_outs_user_id_83bc629a_fk_auth_user;
ALTER TABLE ONLY public.token_blacklist_blacklistedtoken DROP CONSTRAINT token_blacklist_blacklistedtoken_token_id_3cc7fe56_fk;
ALTER TABLE ONLY public.mainwebsite_blogpost_tags DROP CONSTRAINT mainwebsite_blogpost_tags_tag_id_7f60ae8d_fk_mainwebsite_tag_id;
ALTER TABLE ONLY public.mainwebsite_blogpost DROP CONSTRAINT mainwebsite_blogpost_category_id_89eed4db_fk_mainwebsi;
ALTER TABLE ONLY public.mainwebsite_blogpost_tags DROP CONSTRAINT mainwebsite_blogpost_blogpost_id_4e3362c0_fk_mainwebsi;
ALTER TABLE ONLY public.django_admin_log DROP CONSTRAINT django_admin_log_user_id_c564eba6_fk_auth_user_id;
ALTER TABLE ONLY public.django_admin_log DROP CONSTRAINT django_admin_log_content_type_id_c4bce8eb_fk_django_co;
ALTER TABLE ONLY public."dashboardContent_submenu" DROP CONSTRAINT "dashboardContent_sub_mainMenu_id_234eae16_fk_dashboard";
ALTER TABLE ONLY public."dashboardContent_subcategory" DROP CONSTRAINT "dashboardContent_sub_category_id_3e17a646_fk_dashboard";
ALTER TABLE ONLY public."dashboardContent_mainmenu" DROP CONSTRAINT "dashboardContent_mai_subCategory_id_37aea092_fk_dashboard";
ALTER TABLE ONLY public."dashboardContent_content" DROP CONSTRAINT "dashboardContent_con_subMenu_id_07002309_fk_dashboard";
ALTER TABLE ONLY public.base_userprofile DROP CONSTRAINT base_userprofile_user_id_f259b2d7_fk_auth_user_id;
ALTER TABLE ONLY public.base_reportsection DROP CONSTRAINT base_reportsection_report_id_662a2887_fk_base_report__id;
ALTER TABLE ONLY public.base_report_dataseries DROP CONSTRAINT base_report_dataseries_report_id_f7799f89_fk_base_report__id;
ALTER TABLE ONLY public.base_report_dataseries DROP CONSTRAINT base_report_dataseri_dataseries_id_4e2931aa_fk_base_data;
ALTER TABLE ONLY public.base_report DROP CONSTRAINT base_report_creator_id_5a37c182_fk_auth_user_id;
ALTER TABLE ONLY public.base_questionsystemcapacity DROP CONSTRAINT base_questionsystemc_dataseries_id_1180da08_fk_base_data;
ALTER TABLE ONLY public.base_questionsalesprocess DROP CONSTRAINT base_questionsalespr_dataseries_id_7323a30a_fk_base_data;
ALTER TABLE ONLY public.base_questionoverview DROP CONSTRAINT base_questionovervie_dataseries_id_f6aaac18_fk_base_data;
ALTER TABLE ONLY public.base_questionnaireitems DROP CONSTRAINT base_questionnaireit_questionnaire_id_77e22d8d_fk_base_ques;
ALTER TABLE ONLY public.base_questionnaire_answers DROP CONSTRAINT "base_questionnaire_a_questionnaireItems_i_fabf2970_fk_base_ques";
ALTER TABLE ONLY public.base_questionnaire_answer DROP CONSTRAINT "base_questionnaire_a_questionnaireItems_i_2521cdd5_fk_base_ques";
ALTER TABLE ONLY public.base_questionnaire_answers DROP CONSTRAINT base_questionnaire_a_dataseries_id_65b9019a_fk_base_data;
ALTER TABLE ONLY public.base_questionnaire_answer DROP CONSTRAINT base_questionnaire_a_dataseries_id_18b64759_fk_base_data;
ALTER TABLE ONLY public.base_questionfeedback DROP CONSTRAINT base_questionfeedbac_dataseries_id_29664b53_fk_base_data;
ALTER TABLE ONLY public.base_questioncommiunications DROP CONSTRAINT base_questioncommiun_dataseries_id_4d417297_fk_base_data;
ALTER TABLE ONLY public.base_questionaffiliateretails DROP CONSTRAINT base_questionaffilia_dataseries_id_b2c7c65e_fk_base_data;
ALTER TABLE ONLY public.base_payzarin DROP CONSTRAINT base_payzarin_user_id_59e5a905_fk_auth_user_id;
ALTER TABLE ONLY public.base_payzarin DROP CONSTRAINT base_payzarin_plan_id_4107d235_fk_base_plan__id;
ALTER TABLE ONLY public.base_initialsettingbrand DROP CONSTRAINT base_initialsettingbrand_user_id_f1d3b383_fk_auth_user_id;
ALTER TABLE ONLY public.base_initialsettingbrand DROP CONSTRAINT base_initialsettingb_brandprofile_id_1d18f0eb_fk_base_bran;
ALTER TABLE ONLY public.base_inbox DROP CONSTRAINT base_inbox_sender_id_36f05c99_fk_auth_user_id;
ALTER TABLE ONLY public.base_inbox DROP CONSTRAINT base_inbox_receiver_id_8ea2822e_fk_auth_user_id;
ALTER TABLE ONLY public.base_dataseries DROP CONSTRAINT base_dataseries_brandprofile_id_0c4c871b_fk_base_bran;
ALTER TABLE ONLY public.base_dataserie_questionnaire DROP CONSTRAINT base_dataserie_quest_questionnaire_id_067c5957_fk_base_ques;
ALTER TABLE ONLY public.base_dataserie_questionnaire DROP CONSTRAINT base_dataserie_quest_dataseries_id_b6c5cb97_fk_base_data;
ALTER TABLE ONLY public.base_company DROP CONSTRAINT base_company_user_id_0146f508_fk_auth_user_id;
ALTER TABLE ONLY public.base_brandprofile DROP CONSTRAINT base_brandprofile_company_id_dfb45fe3_fk_base_company__id;
ALTER TABLE ONLY public.authtoken_token DROP CONSTRAINT authtoken_token_user_id_35299eff_fk_auth_user_id;
ALTER TABLE ONLY public.auth_user_user_permissions DROP CONSTRAINT auth_user_user_permissions_user_id_a95ead1b_fk_auth_user_id;
ALTER TABLE ONLY public.auth_user_user_permissions DROP CONSTRAINT auth_user_user_permi_permission_id_1fbb5f2c_fk_auth_perm;
ALTER TABLE ONLY public.auth_user_groups DROP CONSTRAINT auth_user_groups_user_id_6a12ed8b_fk_auth_user_id;
ALTER TABLE ONLY public.auth_user_groups DROP CONSTRAINT auth_user_groups_group_id_97559544_fk_auth_group_id;
ALTER TABLE ONLY public.auth_permission DROP CONSTRAINT auth_permission_content_type_id_2f476e4b_fk_django_co;
ALTER TABLE ONLY public.auth_group_permissions DROP CONSTRAINT auth_group_permissions_group_id_b120cbf9_fk_auth_group_id;
ALTER TABLE ONLY public.auth_group_permissions DROP CONSTRAINT auth_group_permissio_permission_id_84c5c92e_fk_auth_perm;
DROP INDEX public.token_blacklist_outstandingtoken_user_id_83bc629a;
DROP INDEX public.token_blacklist_outstandingtoken_jti_hex_d9bdf6f7_like;
DROP INDEX public.mainwebsite_tag_slug_8e04a9f4_like;
DROP INDEX public.mainwebsite_tag_name_fa_a2a7ec43_like;
DROP INDEX public.mainwebsite_tag_name_en_c571127a_like;
DROP INDEX public.mainwebsite_category_slug_79b10c47_like;
DROP INDEX public.mainwebsite_category_name_fa_caaed6b4_like;
DROP INDEX public.mainwebsite_category_name_en_aae252c3_like;
DROP INDEX public.mainwebsite_blogpost_tags_tag_id_7f60ae8d;
DROP INDEX public.mainwebsite_blogpost_tags_blogpost_id_4e3362c0;
DROP INDEX public.mainwebsite_blogpost_slug_48b9ae33_like;
DROP INDEX public.mainwebsite_blogpost_category_id_89eed4db;
DROP INDEX public.django_session_session_key_c0390e0f_like;
DROP INDEX public.django_session_expire_date_a5c62663;
DROP INDEX public.django_admin_log_user_id_c564eba6;
DROP INDEX public.django_admin_log_content_type_id_c4bce8eb;
DROP INDEX public."dashboardContent_submenu_name_fa_011a3b71_like";
DROP INDEX public."dashboardContent_submenu_name_en_68a7f7fa_like";
DROP INDEX public."dashboardContent_submenu_mainMenu_id_234eae16";
DROP INDEX public."dashboardContent_subcategory_name_fa_9ff8cdbf_like";
DROP INDEX public."dashboardContent_subcategory_name_en_7dd45a94_like";
DROP INDEX public."dashboardContent_subcategory_icon_032768e5_like";
DROP INDEX public."dashboardContent_subcategory_hoverIcon_87941389_like";
DROP INDEX public."dashboardContent_subcategory_color_ffe955bf_like";
DROP INDEX public."dashboardContent_subcategory_category_id_3e17a646";
DROP INDEX public."dashboardContent_mainmenu_subCategory_id_37aea092";
DROP INDEX public."dashboardContent_mainmenu_name_fa_e7009e43_like";
DROP INDEX public."dashboardContent_mainmenu_name_en_a7f12c07_like";
DROP INDEX public."dashboardContent_content_subMenu_id_07002309";
DROP INDEX public."dashboardContent_category_name_fa_0488ab5f_like";
DROP INDEX public."dashboardContent_category_name_en_d718bd4f_like";
DROP INDEX public.base_reportsection_report_id_662a2887;
DROP INDEX public.base_report_dataseries_report_id_f7799f89;
DROP INDEX public.base_report_dataseries_dataseries_id_4e2931aa;
DROP INDEX public.base_report_creator_id_5a37c182;
DROP INDEX public.base_questionsystemcapacity_dataseries_id_1180da08;
DROP INDEX public.base_questionsalesprocess_dataseries_id_7323a30a;
DROP INDEX public.base_questionoverview_dataseries_id_f6aaac18;
DROP INDEX public.base_questionnaireitems_questionnaire_id_77e22d8d;
DROP INDEX public."base_questionnaire_answers_questionnaireItems_id_fabf2970";
DROP INDEX public.base_questionnaire_answers_dataseries_id_65b9019a;
DROP INDEX public."base_questionnaire_answer_questionnaireItems_id_2521cdd5";
DROP INDEX public.base_questionnaire_answer_dataseries_id_18b64759;
DROP INDEX public.base_questionfeedback_dataseries_id_29664b53;
DROP INDEX public.base_questioncommiunications_dataseries_id_4d417297;
DROP INDEX public.base_questionaffiliateretails_dataseries_id_b2c7c65e;
DROP INDEX public.base_payzarin_user_id_59e5a905;
DROP INDEX public.base_payzarin_plan_id_4107d235;
DROP INDEX public.base_initialsettingbrand_user_id_f1d3b383;
DROP INDEX public.base_initialsettingbrand_brandprofile_id_1d18f0eb;
DROP INDEX public.base_inbox_sender_id_36f05c99;
DROP INDEX public.base_inbox_receiver_id_8ea2822e;
DROP INDEX public.base_dataseries_brandprofile_id_0c4c871b;
DROP INDEX public.base_dataserie_questionnaire_questionnaire_id_067c5957;
DROP INDEX public.base_dataserie_questionnaire_dataseries_id_b6c5cb97;
DROP INDEX public.base_company_user_id_0146f508;
DROP INDEX public.base_brandprofile_company_id_dfb45fe3;
DROP INDEX public.authtoken_token_key_10f0b77e_like;
DROP INDEX public.auth_user_username_6821ab7c_like;
DROP INDEX public.auth_user_user_permissions_user_id_a95ead1b;
DROP INDEX public.auth_user_user_permissions_permission_id_1fbb5f2c;
DROP INDEX public.auth_user_groups_user_id_6a12ed8b;
DROP INDEX public.auth_user_groups_group_id_97559544;
DROP INDEX public.auth_permission_content_type_id_2f476e4b;
DROP INDEX public.auth_group_permissions_permission_id_84c5c92e;
DROP INDEX public.auth_group_permissions_group_id_b120cbf9;
DROP INDEX public.auth_group_name_a6ea08ec_like;
ALTER TABLE ONLY public.token_blacklist_outstandingtoken DROP CONSTRAINT token_blacklist_outstandingtoken_pkey;
ALTER TABLE ONLY public.token_blacklist_outstandingtoken DROP CONSTRAINT token_blacklist_outstandingtoken_jti_hex_d9bdf6f7_uniq;
ALTER TABLE ONLY public.token_blacklist_blacklistedtoken DROP CONSTRAINT token_blacklist_blacklistedtoken_token_id_key;
ALTER TABLE ONLY public.token_blacklist_blacklistedtoken DROP CONSTRAINT token_blacklist_blacklistedtoken_pkey;
ALTER TABLE ONLY public.mainwebsite_tag DROP CONSTRAINT mainwebsite_tag_slug_key;
ALTER TABLE ONLY public.mainwebsite_tag DROP CONSTRAINT mainwebsite_tag_pkey;
ALTER TABLE ONLY public.mainwebsite_tag DROP CONSTRAINT mainwebsite_tag_name_fa_key;
ALTER TABLE ONLY public.mainwebsite_tag DROP CONSTRAINT mainwebsite_tag_name_en_key;
ALTER TABLE ONLY public.mainwebsite_category DROP CONSTRAINT mainwebsite_category_slug_key;
ALTER TABLE ONLY public.mainwebsite_category DROP CONSTRAINT mainwebsite_category_pkey;
ALTER TABLE ONLY public.mainwebsite_category DROP CONSTRAINT mainwebsite_category_name_fa_key;
ALTER TABLE ONLY public.mainwebsite_category DROP CONSTRAINT mainwebsite_category_name_en_key;
ALTER TABLE ONLY public.mainwebsite_blogpost_tags DROP CONSTRAINT mainwebsite_blogpost_tags_pkey;
ALTER TABLE ONLY public.mainwebsite_blogpost_tags DROP CONSTRAINT mainwebsite_blogpost_tags_blogpost_id_tag_id_4710a9a6_uniq;
ALTER TABLE ONLY public.mainwebsite_blogpost DROP CONSTRAINT mainwebsite_blogpost_slug_key;
ALTER TABLE ONLY public.mainwebsite_blogpost DROP CONSTRAINT mainwebsite_blogpost_pkey;
ALTER TABLE ONLY public.mainwebsite_alertmodal DROP CONSTRAINT mainwebsite_alertmodal_pkey;
ALTER TABLE ONLY public.django_session DROP CONSTRAINT django_session_pkey;
ALTER TABLE ONLY public.django_migrations DROP CONSTRAINT django_migrations_pkey;
ALTER TABLE ONLY public.django_content_type DROP CONSTRAINT django_content_type_pkey;
ALTER TABLE ONLY public.django_content_type DROP CONSTRAINT django_content_type_app_label_model_76bd3d3b_uniq;
ALTER TABLE ONLY public.django_admin_log DROP CONSTRAINT django_admin_log_pkey;
ALTER TABLE ONLY public."dashboardContent_submenu" DROP CONSTRAINT "dashboardContent_submenu_pkey";
ALTER TABLE ONLY public."dashboardContent_submenu" DROP CONSTRAINT "dashboardContent_submenu_name_fa_key";
ALTER TABLE ONLY public."dashboardContent_submenu" DROP CONSTRAINT "dashboardContent_submenu_name_en_key";
ALTER TABLE ONLY public."dashboardContent_subcategory" DROP CONSTRAINT "dashboardContent_subcategory_pkey";
ALTER TABLE ONLY public."dashboardContent_subcategory" DROP CONSTRAINT "dashboardContent_subcategory_name_fa_key";
ALTER TABLE ONLY public."dashboardContent_subcategory" DROP CONSTRAINT "dashboardContent_subcategory_name_en_key";
ALTER TABLE ONLY public."dashboardContent_subcategory" DROP CONSTRAINT "dashboardContent_subcategory_icon_key";
ALTER TABLE ONLY public."dashboardContent_subcategory" DROP CONSTRAINT "dashboardContent_subcategory_hoverIcon_key";
ALTER TABLE ONLY public."dashboardContent_subcategory" DROP CONSTRAINT "dashboardContent_subcategory_color_key";
ALTER TABLE ONLY public."dashboardContent_mainmenu" DROP CONSTRAINT "dashboardContent_mainmenu_pkey";
ALTER TABLE ONLY public."dashboardContent_mainmenu" DROP CONSTRAINT "dashboardContent_mainmenu_name_fa_key";
ALTER TABLE ONLY public."dashboardContent_mainmenu" DROP CONSTRAINT "dashboardContent_mainmenu_name_en_key";
ALTER TABLE ONLY public."dashboardContent_content" DROP CONSTRAINT "dashboardContent_content_pkey";
ALTER TABLE ONLY public."dashboardContent_category" DROP CONSTRAINT "dashboardContent_category_pkey";
ALTER TABLE ONLY public."dashboardContent_category" DROP CONSTRAINT "dashboardContent_category_name_fa_key";
ALTER TABLE ONLY public."dashboardContent_category" DROP CONSTRAINT "dashboardContent_category_name_en_key";
ALTER TABLE ONLY public.base_userprofile DROP CONSTRAINT base_userprofile_user_id_key;
ALTER TABLE ONLY public.base_userprofile DROP CONSTRAINT base_userprofile_pkey;
ALTER TABLE ONLY public.base_requestdemo DROP CONSTRAINT base_requestdemo_pkey;
ALTER TABLE ONLY public.base_reportsection DROP CONSTRAINT base_reportsection_pkey;
ALTER TABLE ONLY public.base_report DROP CONSTRAINT base_report_pkey;
ALTER TABLE ONLY public.base_report_dataseries DROP CONSTRAINT base_report_dataseries_report_id_dataseries_id_bc0c996b_uniq;
ALTER TABLE ONLY public.base_report_dataseries DROP CONSTRAINT base_report_dataseries_pkey;
ALTER TABLE ONLY public.base_questionsystemcapacity DROP CONSTRAINT base_questionsystemcapacity_pkey;
ALTER TABLE ONLY public.base_questionsalesprocess DROP CONSTRAINT base_questionsalesprocess_pkey;
ALTER TABLE ONLY public.base_questionoverview DROP CONSTRAINT base_questionoverview_pkey;
ALTER TABLE ONLY public.base_questionnaireitems DROP CONSTRAINT base_questionnaireitems_pkey;
ALTER TABLE ONLY public.base_questionnaire DROP CONSTRAINT base_questionnaire_pkey;
ALTER TABLE ONLY public.base_questionnaire_answers DROP CONSTRAINT base_questionnaire_answers_pkey;
ALTER TABLE ONLY public.base_questionnaire_answer DROP CONSTRAINT base_questionnaire_answer_pkey;
ALTER TABLE ONLY public.base_questionfeedback DROP CONSTRAINT base_questionfeedback_pkey;
ALTER TABLE ONLY public.base_questioncommiunications DROP CONSTRAINT base_questioncommiunications_pkey;
ALTER TABLE ONLY public.base_questionaffiliateretails DROP CONSTRAINT base_questionaffiliateretails_pkey;
ALTER TABLE ONLY public.base_plan DROP CONSTRAINT base_plan_pkey;
ALTER TABLE ONLY public.base_payzarin DROP CONSTRAINT base_payzarin_pkey;
ALTER TABLE ONLY public.base_initialsettingbrand DROP CONSTRAINT base_initialsettingbrand_pkey;
ALTER TABLE ONLY public.base_index DROP CONSTRAINT base_index_pkey;
ALTER TABLE ONLY public.base_inbox DROP CONSTRAINT base_inbox_pkey;
ALTER TABLE ONLY public.base_dataseries DROP CONSTRAINT base_dataseries_pkey;
ALTER TABLE ONLY public.base_dataserie_questionnaire DROP CONSTRAINT base_dataserie_questionnaire_pkey;
ALTER TABLE ONLY public.base_company DROP CONSTRAINT base_company_pkey;
ALTER TABLE ONLY public.base_brandprofile DROP CONSTRAINT base_brandprofile_pkey;
ALTER TABLE ONLY public.authtoken_token DROP CONSTRAINT authtoken_token_user_id_key;
ALTER TABLE ONLY public.authtoken_token DROP CONSTRAINT authtoken_token_pkey;
ALTER TABLE ONLY public.auth_user DROP CONSTRAINT auth_user_username_key;
ALTER TABLE ONLY public.auth_user_user_permissions DROP CONSTRAINT auth_user_user_permissions_user_id_permission_id_14a6b632_uniq;
ALTER TABLE ONLY public.auth_user_user_permissions DROP CONSTRAINT auth_user_user_permissions_pkey;
ALTER TABLE ONLY public.auth_user DROP CONSTRAINT auth_user_pkey;
ALTER TABLE ONLY public.auth_user_groups DROP CONSTRAINT auth_user_groups_user_id_group_id_94350c0c_uniq;
ALTER TABLE ONLY public.auth_user_groups DROP CONSTRAINT auth_user_groups_pkey;
ALTER TABLE ONLY public.auth_permission DROP CONSTRAINT auth_permission_pkey;
ALTER TABLE ONLY public.auth_permission DROP CONSTRAINT auth_permission_content_type_id_codename_01ab375a_uniq;
ALTER TABLE ONLY public.auth_group DROP CONSTRAINT auth_group_pkey;
ALTER TABLE ONLY public.auth_group_permissions DROP CONSTRAINT auth_group_permissions_pkey;
ALTER TABLE ONLY public.auth_group_permissions DROP CONSTRAINT auth_group_permissions_group_id_permission_id_0cd325b0_uniq;
ALTER TABLE ONLY public.auth_group DROP CONSTRAINT auth_group_name_key;
DROP TABLE public.token_blacklist_outstandingtoken;
DROP TABLE public.token_blacklist_blacklistedtoken;
DROP TABLE public.mainwebsite_tag;
DROP TABLE public.mainwebsite_category;
DROP TABLE public.mainwebsite_blogpost_tags;
DROP TABLE public.mainwebsite_blogpost;
DROP TABLE public.mainwebsite_alertmodal;
DROP TABLE public.django_session;
DROP TABLE public.django_migrations;
DROP TABLE public.django_content_type;
DROP TABLE public.django_admin_log;
DROP TABLE public."dashboardContent_submenu";
DROP TABLE public."dashboardContent_subcategory";
DROP TABLE public."dashboardContent_mainmenu";
DROP TABLE public."dashboardContent_content";
DROP TABLE public."dashboardContent_category";
DROP TABLE public.base_userprofile;
DROP TABLE public.base_requestdemo;
DROP TABLE public.base_reportsection;
DROP TABLE public.base_report_dataseries;
DROP TABLE public.base_report;
DROP TABLE public.base_questionsystemcapacity;
DROP TABLE public.base_questionsalesprocess;
DROP TABLE public.base_questionoverview;
DROP TABLE public.base_questionnaireitems;
DROP TABLE public.base_questionnaire_answers;
DROP TABLE public.base_questionnaire_answer;
DROP TABLE public.base_questionnaire;
DROP TABLE public.base_questionfeedback;
DROP TABLE public.base_questioncommiunications;
DROP TABLE public.base_questionaffiliateretails;
DROP TABLE public.base_plan;
DROP TABLE public.base_payzarin;
DROP TABLE public.base_initialsettingbrand;
DROP TABLE public.base_index;
DROP TABLE public.base_inbox;
DROP TABLE public.base_dataseries;
DROP TABLE public.base_dataserie_questionnaire;
DROP TABLE public.base_company;
DROP TABLE public.base_brandprofile;
DROP TABLE public.authtoken_token;
DROP TABLE public.auth_user_user_permissions;
DROP TABLE public.auth_user_groups;
DROP TABLE public.auth_user;
DROP TABLE public.auth_permission;
DROP TABLE public.auth_group_permissions;
DROP TABLE public.auth_group;
SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: auth_group; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.auth_group (
    id integer NOT NULL,
    name character varying(150) NOT NULL
);


ALTER TABLE public.auth_group OWNER TO django;

--
-- Name: auth_group_id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.auth_group ALTER COLUMN id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.auth_group_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: auth_group_permissions; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.auth_group_permissions (
    id bigint NOT NULL,
    group_id integer NOT NULL,
    permission_id integer NOT NULL
);


ALTER TABLE public.auth_group_permissions OWNER TO django;

--
-- Name: auth_group_permissions_id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.auth_group_permissions ALTER COLUMN id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.auth_group_permissions_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: auth_permission; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.auth_permission (
    id integer NOT NULL,
    name character varying(255) NOT NULL,
    content_type_id integer NOT NULL,
    codename character varying(100) NOT NULL
);


ALTER TABLE public.auth_permission OWNER TO django;

--
-- Name: auth_permission_id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.auth_permission ALTER COLUMN id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.auth_permission_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: auth_user; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.auth_user (
    id integer NOT NULL,
    password character varying(128) NOT NULL,
    last_login timestamp with time zone,
    is_superuser boolean NOT NULL,
    username character varying(150) NOT NULL,
    first_name character varying(150) NOT NULL,
    last_name character varying(150) NOT NULL,
    email character varying(254) NOT NULL,
    is_staff boolean NOT NULL,
    is_active boolean NOT NULL,
    date_joined timestamp with time zone NOT NULL
);


ALTER TABLE public.auth_user OWNER TO django;

--
-- Name: auth_user_groups; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.auth_user_groups (
    id bigint NOT NULL,
    user_id integer NOT NULL,
    group_id integer NOT NULL
);


ALTER TABLE public.auth_user_groups OWNER TO django;

--
-- Name: auth_user_groups_id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.auth_user_groups ALTER COLUMN id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.auth_user_groups_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: auth_user_id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.auth_user ALTER COLUMN id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.auth_user_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: auth_user_user_permissions; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.auth_user_user_permissions (
    id bigint NOT NULL,
    user_id integer NOT NULL,
    permission_id integer NOT NULL
);


ALTER TABLE public.auth_user_user_permissions OWNER TO django;

--
-- Name: auth_user_user_permissions_id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.auth_user_user_permissions ALTER COLUMN id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.auth_user_user_permissions_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: authtoken_token; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.authtoken_token (
    key character varying(40) NOT NULL,
    created timestamp with time zone NOT NULL,
    user_id integer NOT NULL
);


ALTER TABLE public.authtoken_token OWNER TO django;

--
-- Name: base_brandprofile; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.base_brandprofile (
    _id integer NOT NULL,
    name character varying(100) NOT NULL,
    offering_type character varying(100),
    business_type character varying(500),
    business_operation_type character varying(100),
    industry character varying(100),
    years_in_operation character varying(100),
    years_in_business_unit character varying(100),
    employee_count character varying(100),
    logo_image text,
    organization_post_box character varying(255),
    work_phone character varying(20),
    postal_address text,
    website character varying(100),
    facebook character varying(100),
    instagram character varying(100),
    youtube character varying(100),
    linkedin character varying(100),
    business_market_description character varying(100),
    serious_competitors_count character varying(100),
    "percentComplete" integer,
    "createdAt" timestamp with time zone,
    company_id integer,
    resume text,
    serious_competitors_num character varying(100),
    "activeBrand" boolean NOT NULL,
    currency character varying(100),
    is_submitted boolean NOT NULL,
    has_dataseries boolean NOT NULL
);


ALTER TABLE public.base_brandprofile OWNER TO django;

--
-- Name: base_brandprofile__id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.base_brandprofile ALTER COLUMN _id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.base_brandprofile__id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: base_company; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.base_company (
    _id integer NOT NULL,
    name character varying(200),
    "createdAt" timestamp with time zone NOT NULL,
    user_id integer,
    "typeCompany" character varying(200)
);


ALTER TABLE public.base_company OWNER TO django;

--
-- Name: base_company__id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.base_company ALTER COLUMN _id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.base_company__id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: base_dataserie_questionnaire; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.base_dataserie_questionnaire (
    _id integer NOT NULL,
    "numberComplete" integer,
    "percentComplete" integer,
    "createdAt" timestamp with time zone,
    dataseries_id integer,
    questionnaire_id integer
);


ALTER TABLE public.base_dataserie_questionnaire OWNER TO django;

--
-- Name: base_dataserie_questionnaire__id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.base_dataserie_questionnaire ALTER COLUMN _id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.base_dataserie_questionnaire__id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: base_dataseries; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.base_dataseries (
    _id integer NOT NULL,
    name character varying(100),
    "percentComplete" integer,
    "createdAt" timestamp with time zone,
    brandprofile_id integer,
    "dateReportRequest" timestamp with time zone,
    "reportRequest" boolean NOT NULL,
    "reportSubmit" boolean NOT NULL
);


ALTER TABLE public.base_dataseries OWNER TO django;

--
-- Name: base_dataseries__id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.base_dataseries ALTER COLUMN _id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.base_dataseries__id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: base_inbox; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.base_inbox (
    id integer NOT NULL,
    number_inbox character varying(100),
    subject text,
    content text,
    created_at timestamp with time zone NOT NULL,
    receiver_id integer,
    sender_id integer,
    "isArchived" boolean NOT NULL,
    "isDeleted" boolean NOT NULL,
    "isReaded" boolean NOT NULL,
    "isStared" boolean NOT NULL
);


ALTER TABLE public.base_inbox OWNER TO django;

--
-- Name: base_inbox_id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.base_inbox ALTER COLUMN id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.base_inbox_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: base_index; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.base_index (
    _id integer NOT NULL,
    name character varying(200),
    "titleEn" character varying(200),
    "descEn" text,
    "titleFa" character varying(200),
    "descFa" text,
    "createdAt" timestamp with time zone NOT NULL,
    image text NOT NULL
);


ALTER TABLE public.base_index OWNER TO django;

--
-- Name: base_index__id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.base_index ALTER COLUMN _id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.base_index__id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: base_initialsettingbrand; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.base_initialsettingbrand (
    _id integer NOT NULL,
    "QA07" character varying(100),
    "timeInterval" character varying(500),
    "QA01" character varying(100),
    "createdAt" timestamp with time zone,
    brandprofile_id integer,
    user_id integer,
    "QA08" character varying(100),
    "typeQA07" character varying(100)
);


ALTER TABLE public.base_initialsettingbrand OWNER TO django;

--
-- Name: base_initialsettingbrand__id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.base_initialsettingbrand ALTER COLUMN _id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.base_initialsettingbrand__id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: base_payzarin; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.base_payzarin (
    _id integer NOT NULL,
    ref_id character varying(200),
    price bigint,
    "createdAt" timestamp with time zone NOT NULL,
    user_id integer,
    "isPaid" boolean NOT NULL,
    "paidAt" timestamp with time zone,
    plan_id integer
);


ALTER TABLE public.base_payzarin OWNER TO django;

--
-- Name: base_payzarin__id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.base_payzarin ALTER COLUMN _id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.base_payzarin__id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: base_plan; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.base_plan (
    _id integer NOT NULL,
    name character varying(200),
    duration character varying(200),
    price bigint,
    "withConsultant" boolean NOT NULL,
    "createdAt" timestamp with time zone NOT NULL
);


ALTER TABLE public.base_plan OWNER TO django;

--
-- Name: base_plan__id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.base_plan ALTER COLUMN _id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.base_plan__id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: base_questionaffiliateretails; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.base_questionaffiliateretails (
    _id integer NOT NULL,
    "QB25" character varying(100),
    "QB26" bigint,
    "QB26a" bigint,
    "QB27" bigint,
    "QB27a" bigint,
    "QB28" bigint,
    "QB28a" bigint,
    "QB29" bigint,
    "QB29a" bigint,
    "QB30" bigint,
    "QB30a" bigint,
    "QB31" bigint,
    "QB31a" bigint,
    "QB31b" bigint,
    "QB31c" bigint,
    "QB32" character varying(100),
    "QB33" bigint,
    "QB33a" bigint,
    "QB39" character varying(100),
    "QB40" bigint,
    "QB41" bigint,
    "QB42" bigint,
    "QB43" bigint,
    "QB44" bigint,
    "QB45" bigint,
    "QB46" character varying(100),
    "QB47" bigint,
    "percentComplete" integer,
    "createdAt" timestamp with time zone,
    dataseries_id integer,
    "QB34" bigint,
    "QB34a" bigint,
    "QB35" bigint,
    "QB35a" bigint,
    "QB36" bigint,
    "QB36a" bigint,
    "QB37" bigint,
    "QB37a" bigint,
    "QB38" bigint,
    "QB38a" bigint,
    "QB38b" bigint,
    "QB38c" bigint,
    "QB48" bigint,
    "QB49" bigint,
    "QB50" bigint,
    "QB51" character varying(100),
    "QB52" bigint,
    "QB53" bigint,
    "QB54" bigint,
    "QB55" bigint,
    "QB251" character varying(100),
    "QB321" character varying(100),
    "QB461" character varying(100)
);


ALTER TABLE public.base_questionaffiliateretails OWNER TO django;

--
-- Name: base_questionaffiliateretails__id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.base_questionaffiliateretails ALTER COLUMN _id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.base_questionaffiliateretails__id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: base_questioncommiunications; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.base_questioncommiunications (
    _id integer NOT NULL,
    "createdAt" timestamp with time zone,
    dataseries_id integer,
    "percentComplete" integer,
    "QB01" bigint,
    "QB02" bigint,
    "QB03" bigint,
    "QB04" bigint,
    "QB05" bigint,
    "QB06" bigint,
    "QB07" bigint,
    "QB08" bigint,
    "QB09" bigint,
    "QB10" bigint,
    "QB11" bigint,
    "QB12" bigint,
    "QB13" bigint,
    "QB14" bigint,
    "QB15" bigint,
    "QB16" bigint,
    "QB17" bigint,
    "QB18" bigint,
    "QB19" bigint,
    "QB20" bigint,
    "QB21" bigint,
    "QB22" bigint,
    "QB23" bigint,
    "QB24" bigint,
    "QB56" bigint,
    "QB57" bigint
);


ALTER TABLE public.base_questioncommiunications OWNER TO django;

--
-- Name: base_questioncommiunications__id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.base_questioncommiunications ALTER COLUMN _id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.base_questioncommiunications__id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: base_questionfeedback; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.base_questionfeedback (
    _id integer NOT NULL,
    "QE01" integer,
    "QE02" integer,
    "QE03" bigint,
    "QE04" integer,
    "QE05" integer,
    "QE06" integer,
    "QE07" integer,
    "QE08" integer,
    "QE09" integer,
    "QE10" integer,
    "QE11" integer,
    "QE12" bigint,
    "QE13" integer,
    "QE14" bigint,
    "QE15" character varying(100),
    "QE16" bigint,
    "percentComplete" integer,
    "createdAt" timestamp with time zone,
    dataseries_id integer,
    "QE15_type" character varying(100),
    "QE17" integer,
    "QE18" integer
);


ALTER TABLE public.base_questionfeedback OWNER TO django;

--
-- Name: base_questionfeedback__id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.base_questionfeedback ALTER COLUMN _id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.base_questionfeedback__id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: base_questionnaire; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.base_questionnaire (
    _id integer NOT NULL,
    "nameEn" character varying(100),
    "nameFa" character varying(100),
    "numberItems" character varying(5),
    color character varying(10),
    "descEn" character varying(200),
    "descFa" character varying(200)
);


ALTER TABLE public.base_questionnaire OWNER TO django;

--
-- Name: base_questionnaire__id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.base_questionnaire ALTER COLUMN _id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.base_questionnaire__id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: base_questionnaire_answer; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.base_questionnaire_answer (
    _id integer NOT NULL,
    answer text,
    is_valid boolean NOT NULL,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    dataseries_id integer,
    "questionnaireItems_id" integer
);


ALTER TABLE public.base_questionnaire_answer OWNER TO django;

--
-- Name: base_questionnaire_answer__id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.base_questionnaire_answer ALTER COLUMN _id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.base_questionnaire_answer__id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: base_questionnaire_answers; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.base_questionnaire_answers (
    _id integer NOT NULL,
    answer character varying(100),
    "createdAt" timestamp with time zone,
    dataseries_id integer,
    "questionnaireItems_id" integer
);


ALTER TABLE public.base_questionnaire_answers OWNER TO django;

--
-- Name: base_questionnaire_answers__id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.base_questionnaire_answers ALTER COLUMN _id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.base_questionnaire_answers__id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: base_questionnaireitems; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.base_questionnaireitems (
    _id integer NOT NULL,
    "QuestionID" character varying(10),
    "indexEn" character varying(100),
    "indexFa" character varying(100),
    "questionEn" character varying(500),
    "questionFa" character varying(500),
    "questionType" character varying(50),
    step character varying(5),
    dependency character varying(5),
    questionnaire_id integer,
    "questionInsideEn" character varying(50),
    "questionInsideFa" character varying(50),
    "questionHelpEn" character varying(500),
    "questionHelpFa" character varying(500),
    "textRadioEn" character varying(500),
    "textRadioFa" character varying(500),
    "topTextEn" character varying(500),
    "topTextFa" character varying(500),
    "questionNumber" integer,
    "position" integer,
    "answerType" character varying(50)
);


ALTER TABLE public.base_questionnaireitems OWNER TO django;

--
-- Name: base_questionnaireitems__id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.base_questionnaireitems ALTER COLUMN _id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.base_questionnaireitems__id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: base_questionoverview; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.base_questionoverview (
    _id integer NOT NULL,
    "QA03" character varying(100),
    "QA02" bigint,
    "QA06" character varying(100),
    "QA05" character varying(100),
    "QA04" bigint,
    "createdAt" timestamp with time zone,
    dataseries_id integer,
    "percentComplete" integer,
    "QA10" character varying(100),
    "QA08" character varying(100),
    "QA09" character varying(100)
);


ALTER TABLE public.base_questionoverview OWNER TO django;

--
-- Name: base_questionoverview__id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.base_questionoverview ALTER COLUMN _id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.base_questionoverview__id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: base_questionsalesprocess; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.base_questionsalesprocess (
    _id integer NOT NULL,
    "QC07" integer,
    "QC08" character varying(100),
    "QC09_other" character varying(100),
    "QC10_other" character varying(100),
    "QC11_other" character varying(100),
    "QC12_other" character varying(100),
    "QC09_virtualMessenger" character varying(100),
    "QC10_virtualMessenger" character varying(100),
    "QC11_virtualMessenger" character varying(100),
    "QC12_virtualMessenger" character varying(100),
    "QC09_tel" character varying(100),
    "QC10_tel" character varying(100),
    "QC11_tel" character varying(100),
    "QC12_tel" character varying(100),
    "QC09_sms" character varying(100),
    "QC10_sms" character varying(100),
    "QC11_sms" character varying(100),
    "QC12_sms" character varying(100),
    "QC09_siteForm" character varying(100),
    "QC10_siteForm" character varying(100),
    "QC11_siteForm" character varying(100),
    "QC12_siteForm" character varying(100),
    "QC09_socialMedia" character varying(100),
    "QC10_socialMedia" character varying(100),
    "QC11_socialMedia" character varying(100),
    "QC12_socialMedia" character varying(100),
    "QC09_inperson" character varying(100),
    "QC10_inperson" character varying(100),
    "QC11_inperson" character varying(100),
    "QC12_inperson" character varying(100),
    "QC09_email" character varying(100),
    "QC10_email" character varying(100),
    "QC11_email" character varying(100),
    "QC12_email" character varying(100),
    "createdAt" timestamp with time zone,
    dataseries_id integer,
    "QC08_email" boolean NOT NULL,
    "QC08_virtualMessenger" boolean NOT NULL,
    "QC08_inperson" boolean NOT NULL,
    "QC08_other" boolean NOT NULL,
    "QC08_siteForm" boolean NOT NULL,
    "QC08_sms" boolean NOT NULL,
    "QC08_socialMedia" boolean NOT NULL,
    "QC08_tel" boolean NOT NULL,
    "QC01" integer,
    "QC02" integer,
    "QC03" integer,
    "QC04" integer,
    "QC05" integer,
    "QC06" integer,
    "percentComplete" integer
);


ALTER TABLE public.base_questionsalesprocess OWNER TO django;

--
-- Name: base_questionsalesprocess__id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.base_questionsalesprocess ALTER COLUMN _id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.base_questionsalesprocess__id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: base_questionsystemcapacity; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.base_questionsystemcapacity (
    _id integer NOT NULL,
    "QD01" character varying(100),
    "QD02" character varying(100),
    "QD03" character varying(100),
    "QD04" character varying(100),
    "QD05" character varying(400),
    "percentComplete" integer,
    "createdAt" timestamp with time zone,
    dataseries_id integer,
    "QD06" bigint
);


ALTER TABLE public.base_questionsystemcapacity OWNER TO django;

--
-- Name: base_questionsystemcapacity__id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.base_questionsystemcapacity ALTER COLUMN _id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.base_questionsystemcapacity__id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: base_report; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.base_report (
    _id integer NOT NULL,
    name character varying(200),
    "createdAt" timestamp with time zone,
    creator_id integer,
    file text
);


ALTER TABLE public.base_report OWNER TO django;

--
-- Name: base_report__id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.base_report ALTER COLUMN _id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.base_report__id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: base_report_dataseries; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.base_report_dataseries (
    id bigint NOT NULL,
    report_id integer NOT NULL,
    dataseries_id integer NOT NULL
);


ALTER TABLE public.base_report_dataseries OWNER TO django;

--
-- Name: base_report_dataseries_id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.base_report_dataseries ALTER COLUMN id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.base_report_dataseries_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: base_reportsection; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.base_reportsection (
    _id integer NOT NULL,
    title character varying(100),
    top_text text,
    bottom_text text,
    image text,
    "createdAt" timestamp with time zone,
    report_id integer
);


ALTER TABLE public.base_reportsection OWNER TO django;

--
-- Name: base_reportsection__id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.base_reportsection ALTER COLUMN _id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.base_reportsection__id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: base_requestdemo; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.base_requestdemo (
    _id integer NOT NULL,
    "firstName" character varying(200),
    "lastName" character varying(200),
    email character varying(200),
    phone character varying(200),
    country character varying(200),
    "comanyName" character varying(200),
    "desc" character varying(1000),
    "createdAt" timestamp with time zone NOT NULL
);


ALTER TABLE public.base_requestdemo OWNER TO django;

--
-- Name: base_requestdemo__id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.base_requestdemo ALTER COLUMN _id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.base_requestdemo__id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: base_userprofile; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.base_userprofile (
    id bigint NOT NULL,
    verification_code character varying(6),
    code_expires_at timestamp with time zone,
    user_id integer NOT NULL,
    guide_shown boolean NOT NULL,
    "Mobile" character varying(100),
    address character varying(100),
    city character varying(100),
    country character varying(100),
    education character varying(100),
    "firstName" character varying(100),
    image text,
    "jobPosition" character varying(100),
    "lastName" character varying(100),
    organization character varying(100),
    "postBox" character varying(100),
    "professionalBio" text,
    resume text,
    "workPhone" character varying(100),
    "guideAnalysis_shown" boolean NOT NULL,
    login_method character varying(10) NOT NULL,
    "exampleChart_shown" boolean NOT NULL,
    have_subscription boolean NOT NULL,
    "percentComplete" integer,
    "guideBrands_shown" boolean NOT NULL
);


ALTER TABLE public.base_userprofile OWNER TO django;

--
-- Name: base_userprofile_id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.base_userprofile ALTER COLUMN id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.base_userprofile_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: dashboardContent_category; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public."dashboardContent_category" (
    _id integer NOT NULL,
    name_en character varying(255),
    name_fa character varying(255)
);


ALTER TABLE public."dashboardContent_category" OWNER TO django;

--
-- Name: dashboardContent_category__id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public."dashboardContent_category" ALTER COLUMN _id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public."dashboardContent_category__id_seq"
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: dashboardContent_content; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public."dashboardContent_content" (
    _id integer NOT NULL,
    content_en text NOT NULL,
    content_fa text NOT NULL,
    created_at timestamp with time zone NOT NULL,
    "subMenu_id" integer
);


ALTER TABLE public."dashboardContent_content" OWNER TO django;

--
-- Name: dashboardContent_content__id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public."dashboardContent_content" ALTER COLUMN _id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public."dashboardContent_content__id_seq"
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: dashboardContent_mainmenu; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public."dashboardContent_mainmenu" (
    _id integer NOT NULL,
    name_en character varying(255),
    name_fa character varying(255),
    "subCategory_id" integer
);


ALTER TABLE public."dashboardContent_mainmenu" OWNER TO django;

--
-- Name: dashboardContent_mainmenu__id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public."dashboardContent_mainmenu" ALTER COLUMN _id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public."dashboardContent_mainmenu__id_seq"
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: dashboardContent_subcategory; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public."dashboardContent_subcategory" (
    _id integer NOT NULL,
    name_en character varying(255),
    name_fa character varying(255),
    color character varying(100),
    icon character varying(100),
    category_id integer,
    "hoverIcon" character varying(100)
);


ALTER TABLE public."dashboardContent_subcategory" OWNER TO django;

--
-- Name: dashboardContent_subcategory__id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public."dashboardContent_subcategory" ALTER COLUMN _id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public."dashboardContent_subcategory__id_seq"
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: dashboardContent_submenu; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public."dashboardContent_submenu" (
    _id integer NOT NULL,
    name_en character varying(255),
    name_fa character varying(255),
    "mainMenu_id" integer
);


ALTER TABLE public."dashboardContent_submenu" OWNER TO django;

--
-- Name: dashboardContent_submenu__id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public."dashboardContent_submenu" ALTER COLUMN _id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public."dashboardContent_submenu__id_seq"
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: django_admin_log; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.django_admin_log (
    id integer NOT NULL,
    action_time timestamp with time zone NOT NULL,
    object_id text,
    object_repr character varying(200) NOT NULL,
    action_flag smallint NOT NULL,
    change_message text NOT NULL,
    content_type_id integer,
    user_id integer NOT NULL,
    CONSTRAINT django_admin_log_action_flag_check CHECK ((action_flag >= 0))
);


ALTER TABLE public.django_admin_log OWNER TO django;

--
-- Name: django_admin_log_id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.django_admin_log ALTER COLUMN id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.django_admin_log_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: django_content_type; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.django_content_type (
    id integer NOT NULL,
    app_label character varying(100) NOT NULL,
    model character varying(100) NOT NULL
);


ALTER TABLE public.django_content_type OWNER TO django;

--
-- Name: django_content_type_id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.django_content_type ALTER COLUMN id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.django_content_type_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: django_migrations; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.django_migrations (
    id bigint NOT NULL,
    app character varying(255) NOT NULL,
    name character varying(255) NOT NULL,
    applied timestamp with time zone NOT NULL
);


ALTER TABLE public.django_migrations OWNER TO django;

--
-- Name: django_migrations_id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.django_migrations ALTER COLUMN id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.django_migrations_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: django_session; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.django_session (
    session_key character varying(40) NOT NULL,
    session_data text NOT NULL,
    expire_date timestamp with time zone NOT NULL
);


ALTER TABLE public.django_session OWNER TO django;

--
-- Name: mainwebsite_alertmodal; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.mainwebsite_alertmodal (
    id integer NOT NULL,
    title_en character varying(255),
    title_fa character varying(255),
    content_en text NOT NULL,
    content_fa text NOT NULL,
    image character varying(100),
    created_at timestamp with time zone NOT NULL
);


ALTER TABLE public.mainwebsite_alertmodal OWNER TO django;

--
-- Name: mainwebsite_alertmodal_id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.mainwebsite_alertmodal ALTER COLUMN id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.mainwebsite_alertmodal_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: mainwebsite_blogpost; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.mainwebsite_blogpost (
    id bigint NOT NULL,
    slug character varying(255) NOT NULL,
    created_at timestamp with time zone NOT NULL,
    category_id bigint NOT NULL,
    content_en text NOT NULL,
    content_fa text NOT NULL,
    title_en character varying(255),
    title_fa character varying(255),
    image character varying(100),
    "typeLang" character varying(2) NOT NULL
);


ALTER TABLE public.mainwebsite_blogpost OWNER TO django;

--
-- Name: mainwebsite_blogpost_id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.mainwebsite_blogpost ALTER COLUMN id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.mainwebsite_blogpost_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: mainwebsite_blogpost_tags; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.mainwebsite_blogpost_tags (
    id bigint NOT NULL,
    blogpost_id bigint NOT NULL,
    tag_id bigint NOT NULL
);


ALTER TABLE public.mainwebsite_blogpost_tags OWNER TO django;

--
-- Name: mainwebsite_blogpost_tags_id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.mainwebsite_blogpost_tags ALTER COLUMN id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.mainwebsite_blogpost_tags_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: mainwebsite_category; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.mainwebsite_category (
    id bigint NOT NULL,
    slug character varying(255) NOT NULL,
    name_en character varying(255),
    name_fa character varying(255)
);


ALTER TABLE public.mainwebsite_category OWNER TO django;

--
-- Name: mainwebsite_category_id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.mainwebsite_category ALTER COLUMN id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.mainwebsite_category_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: mainwebsite_tag; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.mainwebsite_tag (
    id bigint NOT NULL,
    slug character varying(255) NOT NULL,
    name_en character varying(255),
    name_fa character varying(255)
);


ALTER TABLE public.mainwebsite_tag OWNER TO django;

--
-- Name: mainwebsite_tag_id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.mainwebsite_tag ALTER COLUMN id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.mainwebsite_tag_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: token_blacklist_blacklistedtoken; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.token_blacklist_blacklistedtoken (
    id bigint NOT NULL,
    blacklisted_at timestamp with time zone NOT NULL,
    token_id bigint NOT NULL
);


ALTER TABLE public.token_blacklist_blacklistedtoken OWNER TO django;

--
-- Name: token_blacklist_blacklistedtoken_id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.token_blacklist_blacklistedtoken ALTER COLUMN id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.token_blacklist_blacklistedtoken_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: token_blacklist_outstandingtoken; Type: TABLE; Schema: public; Owner: django
--

CREATE TABLE public.token_blacklist_outstandingtoken (
    id bigint NOT NULL,
    token text NOT NULL,
    created_at timestamp with time zone,
    expires_at timestamp with time zone NOT NULL,
    user_id integer,
    jti character varying(255) NOT NULL
);


ALTER TABLE public.token_blacklist_outstandingtoken OWNER TO django;

--
-- Name: token_blacklist_outstandingtoken_id_seq; Type: SEQUENCE; Schema: public; Owner: django
--

ALTER TABLE public.token_blacklist_outstandingtoken ALTER COLUMN id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.token_blacklist_outstandingtoken_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Data for Name: auth_group; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.auth_group (id, name) FROM stdin;
\.


--
-- Data for Name: auth_group_permissions; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.auth_group_permissions (id, group_id, permission_id) FROM stdin;
\.


--
-- Data for Name: auth_permission; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.auth_permission (id, name, content_type_id, codename) FROM stdin;
1	Can add log entry	1	add_logentry
2	Can change log entry	1	change_logentry
3	Can delete log entry	1	delete_logentry
4	Can view log entry	1	view_logentry
5	Can add permission	2	add_permission
6	Can change permission	2	change_permission
7	Can delete permission	2	delete_permission
8	Can view permission	2	view_permission
9	Can add group	3	add_group
10	Can change group	3	change_group
11	Can delete group	3	delete_group
12	Can view group	3	view_group
13	Can add user	4	add_user
14	Can change user	4	change_user
15	Can delete user	4	delete_user
16	Can view user	4	view_user
17	Can add content type	5	add_contenttype
18	Can change content type	5	change_contenttype
19	Can delete content type	5	delete_contenttype
20	Can view content type	5	view_contenttype
21	Can add session	6	add_session
22	Can change session	6	change_session
23	Can delete session	6	delete_session
24	Can view session	6	view_session
25	Can add blacklisted token	7	add_blacklistedtoken
26	Can change blacklisted token	7	change_blacklistedtoken
27	Can delete blacklisted token	7	delete_blacklistedtoken
28	Can view blacklisted token	7	view_blacklistedtoken
29	Can add outstanding token	8	add_outstandingtoken
30	Can change outstanding token	8	change_outstandingtoken
31	Can delete outstanding token	8	delete_outstandingtoken
32	Can view outstanding token	8	view_outstandingtoken
33	Can add Token	9	add_token
34	Can change Token	9	change_token
35	Can delete Token	9	delete_token
36	Can view Token	9	view_token
37	Can add token	10	add_tokenproxy
38	Can change token	10	change_tokenproxy
39	Can delete token	10	delete_tokenproxy
40	Can view token	10	view_tokenproxy
41	Can add brand profile	11	add_brandprofile
42	Can change brand profile	11	change_brandprofile
43	Can delete brand profile	11	delete_brandprofile
44	Can view brand profile	11	view_brandprofile
45	Can add data series	12	add_dataseries
46	Can change data series	12	change_dataseries
47	Can delete data series	12	delete_dataseries
48	Can view data series	12	view_dataseries
49	Can add report	13	add_report
50	Can change report	13	change_report
51	Can delete report	13	delete_report
52	Can view report	13	view_report
53	Can add report section	14	add_reportsection
54	Can change report section	14	change_reportsection
55	Can delete report section	14	delete_reportsection
56	Can view report section	14	view_reportsection
57	Can add question overview	15	add_questionoverview
58	Can change question overview	15	change_questionoverview
59	Can delete question overview	15	delete_questionoverview
60	Can view question overview	15	view_questionoverview
61	Can add question commiunications	16	add_questioncommiunications
62	Can change question commiunications	16	change_questioncommiunications
63	Can delete question commiunications	16	delete_questioncommiunications
64	Can view question commiunications	16	view_questioncommiunications
65	Can add initial setting brand	17	add_initialsettingbrand
66	Can change initial setting brand	17	change_initialsettingbrand
67	Can delete initial setting brand	17	delete_initialsettingbrand
68	Can view initial setting brand	17	view_initialsettingbrand
69	Can add company	18	add_company
70	Can change company	18	change_company
71	Can delete company	18	delete_company
72	Can view company	18	view_company
73	Can add question sales process	19	add_questionsalesprocess
74	Can change question sales process	19	change_questionsalesprocess
75	Can delete question sales process	19	delete_questionsalesprocess
76	Can view question sales process	19	view_questionsalesprocess
77	Can add question system capacity	20	add_questionsystemcapacity
78	Can change question system capacity	20	change_questionsystemcapacity
79	Can delete question system capacity	20	delete_questionsystemcapacity
80	Can view question system capacity	20	view_questionsystemcapacity
81	Can add question feedback	21	add_questionfeedback
82	Can change question feedback	21	change_questionfeedback
83	Can delete question feedback	21	delete_questionfeedback
84	Can view question feedback	21	view_questionfeedback
85	Can add user profile	22	add_userprofile
86	Can change user profile	22	change_userprofile
87	Can delete user profile	22	delete_userprofile
88	Can view user profile	22	view_userprofile
89	Can add inbox	23	add_inbox
90	Can change inbox	23	change_inbox
91	Can delete inbox	23	delete_inbox
92	Can view inbox	23	view_inbox
93	Can add request demo	24	add_requestdemo
94	Can change request demo	24	change_requestdemo
95	Can delete request demo	24	delete_requestdemo
96	Can view request demo	24	view_requestdemo
97	Can add order	25	add_order
98	Can change order	25	change_order
99	Can delete order	25	delete_order
100	Can view order	25	view_order
101	Can add plan	26	add_plan
102	Can change plan	26	change_plan
103	Can delete plan	26	delete_plan
104	Can view plan	26	view_plan
105	Can add pay zarin	27	add_payzarin
106	Can change pay zarin	27	change_payzarin
107	Can delete pay zarin	27	delete_payzarin
108	Can view pay zarin	27	view_payzarin
109	Can add index	28	add_index
110	Can change index	28	change_index
111	Can delete index	28	delete_index
112	Can view index	28	view_index
113	Can add question affiliate retails	29	add_questionaffiliateretails
114	Can change question affiliate retails	29	change_questionaffiliateretails
115	Can delete question affiliate retails	29	delete_questionaffiliateretails
116	Can view question affiliate retails	29	view_questionaffiliateretails
117	Can add category	30	add_category
118	Can change category	30	change_category
119	Can delete category	30	delete_category
120	Can view category	30	view_category
121	Can add tag	31	add_tag
122	Can change tag	31	change_tag
123	Can delete tag	31	delete_tag
124	Can view tag	31	view_tag
125	Can add blog post	32	add_blogpost
126	Can change blog post	32	change_blogpost
127	Can delete blog post	32	delete_blogpost
128	Can view blog post	32	view_blogpost
129	Can add alert modal	33	add_alertmodal
130	Can change alert modal	33	change_alertmodal
131	Can delete alert modal	33	delete_alertmodal
132	Can view alert modal	33	view_alertmodal
133	Can add questionnaire	34	add_questionnaire
134	Can change questionnaire	34	change_questionnaire
135	Can delete questionnaire	34	delete_questionnaire
136	Can view questionnaire	34	view_questionnaire
137	Can add questionnaire items	35	add_questionnaireitems
138	Can change questionnaire items	35	change_questionnaireitems
139	Can delete questionnaire items	35	delete_questionnaireitems
140	Can view questionnaire items	35	view_questionnaireitems
141	Can add data serie_ questionnaire	36	add_dataserie_questionnaire
142	Can change data serie_ questionnaire	36	change_dataserie_questionnaire
143	Can delete data serie_ questionnaire	36	delete_dataserie_questionnaire
144	Can view data serie_ questionnaire	36	view_dataserie_questionnaire
145	Can add category	37	add_category
146	Can change category	37	change_category
147	Can delete category	37	delete_category
148	Can view category	37	view_category
149	Can add main menu	38	add_mainmenu
150	Can change main menu	38	change_mainmenu
151	Can delete main menu	38	delete_mainmenu
152	Can view main menu	38	view_mainmenu
153	Can add sub menu	39	add_submenu
154	Can change sub menu	39	change_submenu
155	Can delete sub menu	39	delete_submenu
156	Can view sub menu	39	view_submenu
157	Can add sub category	40	add_subcategory
158	Can change sub category	40	change_subcategory
159	Can delete sub category	40	delete_subcategory
160	Can view sub category	40	view_subcategory
161	Can add content	41	add_content
162	Can change content	41	change_content
163	Can delete content	41	delete_content
164	Can view content	41	view_content
165	Can add questionnaire_ answers	42	add_questionnaire_answers
166	Can change questionnaire_ answers	42	change_questionnaire_answers
167	Can delete questionnaire_ answers	42	delete_questionnaire_answers
168	Can view questionnaire_ answers	42	view_questionnaire_answers
169	Can add questionnaire_ answer	43	add_questionnaire_answer
170	Can change questionnaire_ answer	43	change_questionnaire_answer
171	Can delete questionnaire_ answer	43	delete_questionnaire_answer
172	Can view questionnaire_ answer	43	view_questionnaire_answer
\.


--
-- Data for Name: auth_user; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.auth_user (id, password, last_login, is_superuser, username, first_name, last_name, email, is_staff, is_active, date_joined) FROM stdin;
40	pbkdf2_sha256$390000$s5U2DERxhZ3ke158v8Z8vf$Lw3mHmF4+keEIjfook2KVb8zvxkK0ThBTcfxUPuPaCg=	\N	f	user@metrixz.com	Metrixz		user@metrixz.com	f	t	2025-06-09 08:47:07+00
37		\N	f	leon.developer323@gmail.com			leon.developer323@gmail.com	f	t	2025-05-27 08:48:50.9844+00
38		\N	f	mansoursadeghi1319@gmail.com			mansoursadeghi1319@gmail.com	f	t	2025-05-31 18:12:23.440391+00
2	pbkdf2_sha256$390000$ZNOB6sfhTVaxqwaFZZL32V$oj8Gv7taOaNRrPLXuHDd5SuKvZEZQctt5THyN8jtfvk=	2025-08-05 11:30:09.138822+00	t	admin@metrixz.com			admin@metrixz.com	t	t	2025-02-20 10:04:51.092708+00
41	pbkdf2_sha256$390000$gUbaUDXwBpyZ0AefXAZ5bX$cJ64A4mOHRKQdAqb2qq5SNJC0PTWWTobsHKkaZ57aXQ=	\N	f	Dr.Khanlar	Shahram	Khanlar		f	t	2025-06-10 13:22:23+00
48		\N	f	shima.pouyagaran@gmail.com			shima.pouyagaran@gmail.com	f	t	2025-06-30 13:23:55.541353+00
6	pbkdf2_sha256$390000$KlK3qfnwwB259QwAaHRj56$vAldQQBAQ7X0vMm8QP/0KGTFO1/pAk5XTEiXDOr2i3M=	\N	f	n.ghobaei@gmail.com			n.ghobaei@gmail.com	f	t	2025-03-04 10:19:05.556056+00
\.


--
-- Data for Name: auth_user_groups; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.auth_user_groups (id, user_id, group_id) FROM stdin;
\.


--
-- Data for Name: auth_user_user_permissions; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.auth_user_user_permissions (id, user_id, permission_id) FROM stdin;
\.


--
-- Data for Name: authtoken_token; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.authtoken_token (key, created, user_id) FROM stdin;
a2394c793e8ebeb2e39a340417eb07b72bd4428f	2025-02-20 10:38:59.984112+00	2
195ab92b67afcfdfa6b18caa7e97557a70120e95	2025-03-04 10:20:00.428962+00	6
e2880cdb56ee3b8b94d6f51d89938440a849b4ca	2025-05-27 08:48:51.124713+00	37
465f76426dcbbd3e2fc67e8f7a8e005735ae89f9	2025-05-31 18:12:23.613434+00	38
881887434d574c5614962562556caa00c3be0790	2025-06-10 13:25:27.140228+00	41
8c970c93762ac60bd6be24bb59f8e4567968945a	2025-06-30 13:23:55.708988+00	48
58807f72254a605554c83a77272c4dfcfae398d7	2025-07-05 14:22:07.848744+00	40
\.


--
-- Data for Name: base_brandprofile; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.base_brandprofile (_id, name, offering_type, business_type, business_operation_type, industry, years_in_operation, years_in_business_unit, employee_count, logo_image, organization_post_box, work_phone, postal_address, website, facebook, instagram, youtube, linkedin, business_market_description, serious_competitors_count, "percentComplete", "createdAt", company_id, resume, serious_competitors_num, "activeBrand", currency, is_submitted, has_dataseries) FROM stdin;
21	برند اول	کالا	["کشاورزی"]	["فروشگاهی"]	["B2B"]	۱۲	\N	۱-۱۰ نفر	data:image/avif;base64, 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	1234567890			\N	\N	\N	\N	\N	انحصاری	زیاد	78	2025-08-03 14:16:21.029021+00	15	\N		t	IRR	t	f
13	مشاوره و نقشه کشی	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	0	2025-07-05 15:12:39.64479+00	12	\N	\N	f	\N	f	t
16	محصولات بهداشتی پیروز	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	0	2025-07-06 12:53:29.398881+00	13	\N	\N	f	\N	f	f
15	اجرا	ترکیبی از کالا و خدمت	["سایر"]	["خرده فروشی خدمات (مانند اتوشویی، آرایشگاه و ...)  "]	["B2B","B2C"]	10	\N	۱۱-۲۵ نفر	data:image/jpeg;base64, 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6AAAAAD/////////////////////////////A+gAAAAA/////////////////////////////wPoAAAAAP////////////////////////////8D6AAAOEJJTQQAAAAAAAACAAI4QklNBAIAAAAAAAYAAAAAAAA4QklNBDAAAAAAAAMBAQEAOEJJTQQtAAAAAAACAAA4QklNBAgAAAAAABAAAAABAAACQAAAAkAAAAAAOEJJTQQeAAAAAAAEAAAAADhCSU0EGgAAAAADSQAAAAYAAAAAAAAAAAAAAfQAAAH0AAAACgBVAG4AdABpAHQAbABlAGQALQAxAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAH0AAAB9AAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAABAAAAABAAAAAAAAbnVsbAAAAAIAAAAGYm91bmRzT2JqYwAAAAEAAAAAAABSY3QxAAAABAAAAABUb3AgbG9uZwAAAAAAAAAATGVmdGxvbmcAAAAAAAAAAEJ0b21sb25nAAAB9AAAAABSZ2h0bG9uZwAAAfQAAAAGc2xpY2VzVmxMcwAAAAFPYmpjAAAAAQAAAAAABXNsaWNlAAAAEgAAAAdzbGljZUlEbG9uZwAAAAAAAAAHZ3JvdXBJRGxvbmcAAAAAAAAABm9yaWdpbmVudW0AAAAMRVNsaWNlT3JpZ2luAAAADWF1dG9HZW5lcmF0ZWQAAAAAVHlwZWVudW0AAAAKRVNsaWNlVHlwZQAAAABJbWcgAAAABmJvdW5kc09iamMAAAABAAAAAAAAUmN0MQAAAAQAAAAAVG9wIGxvbmcAAAAAAAAAAExlZnRsb25nAAAAAAAAAABCdG9tbG9uZwAAAfQAAAAAUmdodGxvbmcAAAH0AAAAA3VybFRFWFQAAAABAAAAAAAAbnVsbFRFWFQAAAABAAAAAAAATXNnZVRFWFQAAAABAAAAAAAGYWx0VGFnVEVYVAAAAAEAAAAAAA5jZWxsVGV4dElzSFRNTGJvb2wBAAAACGNlbGxUZXh0VEVYVAAAAAEAAAAAAAlob3J6QWxpZ25lbnVtAAAAD0VTbGljZUhvcnpBbGlnbgAAAAdkZWZhdWx0AAAACXZlcnRBbGlnbmVudW0AAAAPRVNsaWNlVmVydEFsaWduAAAAB2RlZmF1bHQAAAALYmdDb2xvclR5cGVlbnVtAAAAEUVTbGljZUJHQ29sb3JUeXBlAAAAAE5vbmUAAAAJdG9wT3V0c2V0bG9uZwAAAAAAAAAKbGVmdE91dHNldGxvbmcAAAAAAAAADGJvdHRvbU91dHNldGxvbmcAAAAAAAAAC3JpZ2h0T3V0c2V0bG9uZwAAAAAAOEJJTQQoAAAAAAAMAAAAAj/wAAAAAAAAOEJJTQQRAAAAAAABAQA4QklNBBQAAAAAAAQAAAAFOEJJTQQMAAAAAAvBAAAAAQAAAHgAAAB4AAABaAAAqMAAAAulABgAAf/Y/+0ADEFkb2JlX0NNAAL/7gAOQWRvYmUAZIAAAAAB/9sAhAAMCAgICQgMCQkMEQsKCxEVDwwMDxUYExMVExMYEQwMDAwMDBEMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMAQ0LCw0ODRAODhAUDg4OFBQODg4OFBEMDAwMDBERDAwMDAwMEQwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAz/wAARCAB4AHgDASIAAhEBAxEB/90ABAAI/8QBPwAAAQUBAQEBAQEAAAAAAAAAAwABAgQFBgcICQoLAQABBQEBAQEBAQAAAAAAAAABAAIDBAUGBwgJCgsQAAEEAQMCBAIFBwYIBQMMMwEAAhEDBCESMQVBUWETInGBMgYUkaGxQiMkFVLBYjM0coLRQwclklPw4fFjczUWorKDJkSTVGRFwqN0NhfSVeJl8rOEw9N14/NGJ5SkhbSVxNTk9KW1xdXl9VZmdoaWprbG1ub2N0dXZ3eHl6e3x9fn9xEAAgIBAgQEAwQFBgcHBgU1AQACEQMhMRIEQVFhcSITBTKBkRShsUIjwVLR8DMkYuFygpJDUxVjczTxJQYWorKDByY1wtJEk1SjF2RFVTZ0ZeLys4TD03Xj80aUpIW0lcTU5PSltcXV5fVWZnaGlqa2xtbm9ic3R1dnd4eXp7fH/9oADAMBAAIRAxEAPwDP9Q+Kc2FUfVf5fcl61o7j7lGyt71Cl6vmqQyLDoSOPABEFmnKSmz6nmm9VVy+AXEwAoGxx5EDwSQndlsE6yR4f3pMyHOMwh1M3mAzc48N7CNeAh3ZDACyj3nhz40/q1hJVt1tm4aJF8GDys1jrNwMkOHgrTMqokMskkeRMfMJUpLFW7dtG7mY1lS3juhOLTqwyFHdAnsElJ94S9RV96b1ElNn1PNJVg9JJT//0MTRMY8FW+1n938UjmH82sPMj27o/gmUyNjSZj4ITxkOeQy1zWk6bSBHlwoOyiNNnHmp0vfbeystDQ7V2pMCJSpTJlVpA32OfrPvdu18lYDAJ3AuPgPySibmgAN5GoQbXuDm1VzLvpO7a/Scglm83W0+hWG01fRhnMebk32ZjAGtAhvfsrVdLQIaPYPHk+JRG4+umqBkuEbaOzT21lo+9x8z+6oWSwRG3yPC2W4hiTwmfi1ubDhPghxp9suRUHNbOpk6+cJXObA2jaHakHQqxkt/WIYIawbQOJ8Si24nq4pczUtbvHwHP+anArCHN3FNuVf1rdWsLZMxImCEwsyAwF5buiXe0c/cjS1s7klV9W3ufwCSVKt//9HlPXYR9AH5JvWZ+6hJKx7MFvGUvrfyVa6fYXWWGAIaAD5uO0f9HcqCudNDi94aOAHHyDT9L/pJs8UREkJjI2G+RB8ST+Ceqh1jyTwCJKlaWtr39gJ+CGLamsay6Sz6TgDtknxI9yqEtiIst9r6C8VNsZu8NwC18Xp42B2jye4Mhcv9o6Pb7BVXWeAGvDSf88+5Xum1vxclluPcTVPvrfpoRwo67sod5+K52gVK92Jju/TXMaRyJ1/BWeqOdbhurreWOeWw4EjQa/mrnR9ixXFx2Egx6lxAG7y3lKlN3L9C5ovqc17AYL2kH/ORcBpLvSdw8GD8WlUmZOPk7m1sYx7xtc6uAHATtnZ7XbUfpN7vTIs5rmPMhPh2Y5jq8y+whzm6aEhN6jkrXB9jngRucTHxKgVoRxxoaNQyNsvUd5JKKSPtx7K4i//S43lJJJXWNdWMCxteWzeYrfNbzAMBwjfr+45V0vhz2Pn2QIsEJBouplvcMZlTyC71IJ8QIh39pysfYfttBYHbHH6JWfmF2RTj3NA3OaC7sC5h2/8ASW300S1oWbk0+hbmMX9jVx+hmm2t4DSa9oc0N0s2ncPX/f8AcrbcY06ugOe4QxogDXs381bBFLKt0wANT3WXY83XhjGkDdoTz8VGZEsggOjfyNr2sZOkLFyukPsc32Na4SHWN+k9jomt5d6ns9v+DWzdW+pzGmHQOBrp8kao1vbofkUASEmNhwsXpLqcy7L2NpFsRTXoxpHgChtyW4+DnuGl1b9jGnTV59sLfv2NYfJch1L22XkH+fv3R5Mbt/6pylw3OYDFlHDC2iTLiT8ZTJJLTaSkkySKn//T41JJJXWNdJMnCSmxRkVsxrKrXbQ0l9bjr2/SM9v0VuYgsY1jh9F8QVz9DXvs9KtjrH2Nfo0SYa11tjj/ACWVVvcuh6FlMtxW02CRECedNFR5qFHiHXdt8vPo3BeQQy4bO43aAoOS3EttFoym49w/ODhr/wAY1Hua3aGEb2cbXe4R+77ljP6NdTYfRpddVMtLD7gD+81Vg2Rr4OzVjVFzX35YtsH0QyzY0j+q13vR7pbHpj3dmjkhYA6TkP8AazGfr+/DR/acVsdNwKsCsBoabnGbLBJ1/cYXfmMSICiK6qtGQ8bACCVzPVdhy/0ZDmbGlr26gz3/AM5dT1TLZiYNts/pXN2s8dzva3+ttncuOuLDdYWas3GCRsP+Y4NcxWOTjc77Br8zL0V3RpJflSWg01kkkklP/9TjUkkldY1BOmT6pKUWB4AImDI5EHifatLArvrpbc0bN5Lqz2c0e1UsbHsyr68ashtlx2NJ4Hcv/sNG5dV0a3D6z0tuPjV+hl4XsdUe7h9B7HGP0Waxvs/0d6r8z8tdSzYdJW1R1CQBYIcOfBX8PJrfw7lU78FrhwQR98qocDJY6aifiDCoUG2C9JZbUGbpgeKzruo1MJDTudrIHYDVVa8PKcP0z3R4SiNx8asOdkkVYrGl2Q+CdtZ/Rud+j930rGpAWVE0HCz+o3Zloc6BUw+ys6g+b/3tyqvstseX22Pusd9Kyw7nO/rOKeyt1T3VO1dW5zJ8Q07d34KC1McIxAodGjORkTZWTJ0jCkWLJJJJKf/V42R8fglPgPvSShPOaXk2hy8B3KpKaNNU8JABNM5HclcMURsA6/1QbWfrFitsE72vYwdtzxsM/m/QV76ku9PqGRg2cuoAtI+k19Njm1uZ/KZvs/62sjotno9awLAYAvaJ1/OBHZdF1XpTMDr9mVj1eux132m3DDvTe5r/AKVlDpb6rHOf76XfovV/R/4RDfdiyCpfRbrPVaLepNw+lM+1595h4kV0epr7qrbHM9Vz4+gz/CfnpV9M+udTxZZh0lrfpY++tpcP+M3vexyhfX0LqZdRjFjngkvwryK3M/Of+iv9LIx9v/bf7iLjftnBeyvBe/Hx64L2Zbw7EdWRozEva+3I+07v9Ez0tn84mnHFAykaUmP7Taz9a6XlVfyqg3IZ/nY7vUZ/arUuvWV9K+rOZW4Nfm9Sb9mYzxc/6TWfyMar9Jv/ANKpu+seWyqyrJGOb3tIosqfta2z/Bmxt/pvur/0jGMWT1DpfUsnp37e63fZRjU1irEpcGtyL3vdr6Nf81jMe/8Awn6S30avU9JAYwNVHIToWv8AWnpLcGzFzKNopymllzW8DIqAFrmbf+5Df0v/ABnqLDn711eRjPf9QWPdSyj7Jk1WVV17iG1OPo7v0m6z9I2zfZuXKka/wU0MshpuqOKMwehWIhMn14lIk99T48KUZ49dFh5aXQgsUk8gnuJ79kk/3IVdrPZyXXC//9bjU65tJNdF6SE8LmkkkPUVEtupc0w5ttRB8DvaF6Z1qnA6lTXhlzHZhrddjVOPvcxn8/t/dZt9rV4WkkwZvmD3/VaH2YuzMdbbRjj063hw9autx91P6x/Ps92zZ6ip53UszOvc97zTUPbTRUS1rKx7aqw4fus+muMSSCo8N6vY4f2OrIZZlG1lYlxOO1r7i4fQax136Ov/AI2xEox2dUeGZN+a/PttNeNva2+tlJ93qPvfYPTc2v2PYxv0/wCbXFJI6qnWlPuuVhVXfVvqGFSWuAx3s2tcHOa6tu9rbNm7a9vprzKdzQ7xAK5dJBWDeT0xTQuaSSZ3pISXNpIpf//ZADhCSU0EIQAAAAAAVwAAAAEBAAAADwBBAGQAbwBiAGUAIABQAGgAbwB0AG8AcwBoAG8AcAAAABQAQQBkAG8AYgBlACAAUABoAG8AdABvAHMAaABvAHAAIAAyADAAMgAwAAAAAQA4QklNBAYAAAAAAAcACAEBAAEBAP/hDdJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTQ4IDc5LjE2NDAzNiwgMjAxOS8wOC8xMy0wMTowNjo1NyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RFdnQ9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZUV2ZW50IyIgeG1sbnM6ZGM9Imh0dHA6Ly9wdXJsLm9yZy9kYy9lbGVtZW50cy8xLjEvIiB4bWxuczpwaG90b3Nob3A9Imh0dHA6Ly9ucy5hZG9iZS5jb20vcGhvdG9zaG9wLzEuMC8iIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIDIxLjAgKFdpbmRvd3MpIiB4bXA6Q3JlYXRlRGF0ZT0iMjAyNS0wNi0yN1QxNjozMjozOSswMzozMCIgeG1wOk1ldGFkYXRhRGF0ZT0iMjAyNS0wNi0yN1QxNjozMjozOSswMzozMCIgeG1wOk1vZGlmeURhdGU9IjIwMjUtMDYtMjdUMTY6MzI6MzkrMDM6MzAiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6MGZhYjUxZDUtMTQ1Yy0wOTRkLWE0MjQtNGU4MzRhMzNjYzkwIiB4bXBNTTpEb2N1bWVudElEPSJhZG9iZTpkb2NpZDpwaG90b3Nob3A6NGUxZWZlNjEtMWE4MC00MDQwLTlmNTEtYjE4Y2UxZmZhMmVlIiB4bXBNTTpPcmlnaW5hbERvY3VtZW50SUQ9InhtcC5kaWQ6ZTA3NjFhMGUtZTQ4ZC01ZjQ4LThjNWYtNjhkMjg1NGQ2MDE0IiBkYzpmb3JtYXQ9ImltYWdlL2pwZWciIHBob3Rvc2hvcDpDb2xvck1vZGU9IjMiPiA8eG1wTU06SGlzdG9yeT4gPHJkZjpTZXE+IDxyZGY6bGkgc3RFdnQ6YWN0aW9uPSJjcmVhdGVkIiBzdEV2dDppbnN0YW5jZUlEPSJ4bXAuaWlkOmUwNzYxYTBlLWU0OGQtNWY0OC04YzVmLTY4ZDI4NTRkNjAxNCIgc3RFdnQ6d2hlbj0iMjAyNS0wNi0yN1QxNjozMjozOSswMzozMCIgc3RFdnQ6c29mdHdhcmVBZ2VudD0iQWRvYmUgUGhvdG9zaG9wIDIxLjAgKFdpbmRvd3MpIi8+IDxyZGY6bGkgc3RFdnQ6YWN0aW9uPSJzYXZlZCIgc3RFdnQ6aW5zdGFuY2VJRD0ieG1wLmlpZDowZmFiNTFkNS0xNDVjLTA5NGQtYTQyNC00ZTgzNGEzM2NjOTAiIHN0RXZ0OndoZW49IjIwMjUtMDYtMjdUMTY6MzI6MzkrMDM6MzAiIHN0RXZ0OnNvZnR3YXJlQWdlbnQ9IkFkb2JlIFBob3Rvc2hvcCAyMS4wIChXaW5kb3dzKSIgc3RFdnQ6Y2hhbmdlZD0iLyIvPiA8L3JkZjpTZXE+IDwveG1wTU06SGlzdG9yeT4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+ICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPD94cGFja2V0IGVuZD0idyI/Pv/uACFBZG9iZQBkQAAAAAEDABADAgMGAAAAAAAAAAAAAAAA/9sAhAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAgICAgICAgICAgIDAwMDAwMDAwMDAQEBAQEBAQEBAQECAgECAgMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwP/wgARCAH0AfQDAREAAhEBAxEB/8QA3QAAAQQDAQEBAQAAAAAAAAAABAIDBQYBBwgJAAoLAQACAwEBAQEBAAAAAAAAAAAAAQIDBAUGBwgJEAACAQMDAwMDBAICAgICAwABAgMABAUREgYhEwcQFAggMDEiMhUJQEEjFjMXQiRQGEQlNREAAgEDAwIEBAUCBQQCAAQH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	19185577	02122277111	ایران - تهران	www.iranbrandacademy	\N	\N	\N	\N	رقابت زیاد	محدود	100	2025-07-05 15:26:43.674578+00	12	data:application/pdf;base64, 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MCAwIG9iago8PC9EZXN0cyAyOSAwIFI+PgplbmRvYmoKMzEgMCBvYmoKPDwvTmFtZXMgMzAgMCBSL1R5cGUvQ2F0YWxvZy9QYWdlcyAxMSAwIFIvVmlld2VyUHJlZmVyZW5jZXM8PC9QcmludFNjYWxpbmcvQXBwRGVmYXVsdD4+Pj4KZW5kb2JqCjMyIDAgb2JqCjw8L01vZERhdGUoRDoyMDI1MDYyMTE0MTgyOSswMyczMCcpL0NyZWF0b3IoSmFzcGVyUmVwb3J0cyBcKHJlY2VpcHRSZWNlaXZlZE9ubGluZUxpc3RcKSkvQ3JlYXRpb25EYXRlKEQ6MjAyNTA2MjExNDE4MjkrMDMnMzAnKS9Qcm9kdWNlcihpVGV4dCAyLjEuNyBieSAxVDNYVCk+PgplbmRvYmoKeHJlZgowIDMzCjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAxMzYxNCAwMDAwMCBuIAowMDAwMDEzOTY3IDAwMDAwIG4gCjAwMDAwMjcwNjIgMDAwMDAgbiAKMDAwMDAzMjU5MCAwMDAwMCBuIAowMDAwMDQ1MDIzIDAwMDAwIG4gCjAwMDAwMDAwMTUgMDAwMDAgbiAKMDAwMDAwNTU2MSAwMDAwMCBuIAowMDAwMDU3MzUwIDAwMDAwIG4gCjAwMDAwMTA2OTEgMDAwMDAgbiAKMDAwMDAxMTM0NSAwMDAwMCBuIAowMDAwMDU3NDc5IDAwMDAwIG4gCjAwMDAwMTM5MzEgMDAwMDAgbiAKMDAwMDAxNDA1NSAwMDAwMCBuIAowMDAwMDI1NDAwIDAwMDAwIG4gCjAwMDAwMjU1ODIgMDAwMDAgbiAKMDAwMDAyNjIyNSAwMDAwMCBuIAowMDAwMDI3MTkyIDAwMDAwIG4gCjAwMDAwMzE1NjMgMDAwMDAgbiAKMDAwMDAzMTc1MSAwMDAwMCBuIAowMDAwMDMyMTMzIDAwMDAwIG4gCjAwMDAwMzI3MjEgMDAwMDAgbiAKMDAwMDA0MzM4OSAwMDAwMCBuIAowMDAwMDQzNTgxIDAwMDAwIG4gCjAwMDAwNDQyMTcgMDAwMDAgbiAKMDAwMDA0NTE1NyAwMDAwMCBuIAowMDAwMDU2NTEyIDAwMDAwIG4gCjAwMDAwNTY2OTQgMDAwMDAgbiAKMDAwMDA1Njk4MiAwMDAwMCBuIAowMDAwMDU3NTQzIDAwMDAwIG4gCjAwMDAwNTc1OTkgMDAwMDAgbiAKMDAwMDA1NzYzMyAwMDAwMCBuIAowMDAwMDU3NzM5IDAwMDAwIG4gCnRyYWlsZXIKPDwvSW5mbyAzMiAwIFIvSUQgWzxjMmUyMDI5OWM0NTBiMGMzZmVhYzIzNmY2ZmViYzE5Nj48MjdhYTZkZjExNGM2NTY0OTNkZWQ3YmFjNzZkODNhN2E+XS9Sb290IDMxIDAgUi9TaXplIDMzPj4Kc3RhcnR4cmVmCjU3OTE1CiUlRU9GCg==	5	t	IRR	t	f
18	فامیلا	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	0	2025-07-15 11:57:06.403481+00	14	\N	\N	f	\N	f	f
20	مرسی	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	0	2025-07-15 11:57:25.668597+00	14	\N	\N	f	\N	f	f
19	نانسی	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	0	2025-07-15 11:57:20.600162+00	14	\N	\N	f	\N	f	f
17	اویلا	کالا	["مواد غذایی و نوشیدنی"]	["تولید کننده"]	["B2B"]	۲۵	\N	۵۱-۱۰۰ نفر	data:image/png;base64, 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	1511935813	 02142661000	 دفتر مرکزی : خیابان ولیعصر، ضلع شمالی پارک ساعی، خیابان ساعی یکم، پلاک ۱\n\n	https://golrang.com	\N	https://www.instagram.com/Golrang.Group/	\N	\N	رقابت زیاد	زیاد	92	2025-07-15 11:56:45.472096+00	14	\N		t	IRR	t	t
\.


--
-- Data for Name: base_company; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.base_company (_id, name, "createdAt", user_id, "typeCompany") FROM stdin;
6	هلدینگ اول	2025-04-17 09:57:58.846149+00	\N	یگانه
9	برند هلدینگ	2025-04-19 06:58:00.523045+00	6	Multiple
2	شرکت ساختمانی	2025-03-03 12:11:55.991044+00	6	یگانه
5	پلتفرمیشن	2025-03-05 09:04:40.503399+00	6	یگانه
4	صبا طب پاسارگاد	2025-03-04 11:48:28.198206+00	6	یگانه
3	صبا طب	2025-03-04 10:23:58.106927+00	6	یگانه
10	هلدینگ اول	2025-05-08 08:31:45.03963+00	\N	چندگانه
12	شرکت معماری ایران	2025-07-05 15:12:39.635537+00	6	یگانه
13	هلدینگ ایرانیان	2025-07-06 12:53:29.389801+00	6	چندگانه
14	گروه صنعتی گلرنگ	2025-07-15 11:56:45.461371+00	40	یگانه
15	شرکت اول	2025-08-03 14:16:21.018377+00	\N	یگانه
\.


--
-- Data for Name: base_dataserie_questionnaire; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.base_dataserie_questionnaire (_id, "numberComplete", "percentComplete", "createdAt", dataseries_id, questionnaire_id) FROM stdin;
11	1	12	2025-08-02 08:07:48.716982+00	32	3
12	4	100	2025-08-02 08:08:44.929714+00	32	4
1	8	100	2025-07-29 05:46:08.157039+00	30	1
2	4	200	2025-07-29 06:08:47.017759+00	30	4
10	11	45	2025-08-02 07:41:40.161084+00	32	2
3	7	100	2025-07-29 06:09:35.042378+00	30	5
13	8	88	2025-08-02 08:09:29.621008+00	32	5
4	8	100	2025-07-30 10:59:24.865411+00	31	1
6	0	0	2025-08-01 05:19:12.344217+00	31	3
7	0	0	2025-08-01 05:22:10.365861+00	31	4
8	0	0	2025-08-01 05:35:37.905119+00	31	5
14	18	100	2025-08-02 08:12:41.675385+00	32	6
9	8	100	2025-08-02 07:14:08.639139+00	32	1
5	11	45	2025-07-30 12:43:00.256003+00	31	2
\.


--
-- Data for Name: base_dataseries; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.base_dataseries (_id, name, "percentComplete", "createdAt", brandprofile_id, "dateReportRequest", "reportRequest", "reportSubmit") FROM stdin;
9	فروردین 1404	43	2025-05-03 17:56:29.742444+00	\N	2025-05-03 17:56:29.742413+00	f	f
26	تابستان وحشی	0	2025-05-30 10:48:49.478096+00	\N	2025-05-30 10:48:49.477993+00	f	f
27	اطلاعات بهار 1400	100	2025-07-06 12:59:03.686218+00	15	2025-07-06 12:59:03.686125+00	f	t
24	زمستان 1404	0	2025-05-25 12:38:04.908044+00	\N	2025-05-25 12:38:04.907999+00	f	f
13	تابستان 1404	20	2025-05-25 12:32:43.411433+00	\N	2025-05-25 12:32:43.411366+00	f	f
12	بهار 1404	7	2025-05-25 12:32:35.567655+00	\N	2025-05-25 12:32:35.567599+00	f	f
10	دسته اطلاعات 1403	33	2025-05-08 08:32:12.031572+00	\N	2025-05-08 08:32:12.03146+00	f	f
5	آنجلس - 7 روز نخست سال	100	2025-03-04 12:11:00.493053+00	\N	2025-03-04 12:11:00.49299+00	t	t
3	تابستان - ۱۴۰۳- برج افکن	90	2025-03-03 12:13:34.908948+00	\N	2025-03-03 12:13:34.908922+00	f	f
29	اویلا - بهار ۱۴۰۴	100	2025-07-15 12:04:05.015771+00	17	2025-07-15 12:04:05.015721+00	f	t
30	اویلا - تابستان ۱۴۰۴	100	2025-07-15 12:16:08.584375+00	17	2025-07-15 12:16:08.584327+00	f	t
31	اویلا- پاییز ۱۴۰۳	0	2025-07-30 10:58:54.793854+00	17	2025-07-30 10:58:54.793782+00	f	f
4	زمستان - ۱۴۰۳ - برج افکن	20	2025-03-03 13:15:36.627654+00	\N	2025-03-03 13:15:36.627607+00	f	f
32	اویلا - زمستان ۱۴۰۴	0	2025-08-02 07:11:39.969451+00	17	2025-08-02 07:11:39.96941+00	f	f
33	دسته اول	0	2025-08-03 14:19:04.690779+00	21	2025-08-03 14:19:04.690716+00	f	f
\.


--
-- Data for Name: base_inbox; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.base_inbox (id, number_inbox, subject, content, created_at, receiver_id, sender_id, "isArchived", "isDeleted", "isReaded", "isStared") FROM stdin;
2	۲۴۲۳۴	پیشنهادات تخفیف به مناسبت فرارسیدن نوروز	پیشنهادات تخفیف به مناسبت فرارسیدن نوروز	2025-02-20 10:46:26.484364+00	6	2	f	f	f	f
1	۲۳۴۲۳۴۳	اشتراک شما تا ۱۰ روز آینده منقضی میگردد	لطفا در صورت تمایل نسبت به تمدید اشتراک خود اقدام فرمایید	2025-02-20 10:45:40.634774+00	6	2	f	f	f	f
3	2025051101	خوش آمد گویی	کاربر گرامی به داشبورد متریکس خوش آمدید . جهت بهره گیری بهتر از سایت لطفا به راهنمایی های هر صفحه در هنگام اولین ورود توجه فرمایید	2025-06-11 15:15:43.185427+00	41	2	f	f	f	f
4	202505110۲	خرید اشتراک	در حال حاضر اشتراک سه ماهه برای شما فعال میشود جهت اطلاع از وضعیت اشتراک خود به صفحه اشتراک مراجعه فرمایید	2025-06-11 15:16:50.318398+00	41	2	f	f	f	f
5	23424-24242	خوش آمد گویی	از اینکه به ما اعتماد کردید از شما سپاسگزاریم	2025-07-15 12:32:21.790405+00	40	\N	f	f	f	f
6	۴۲۴۲۴-۲۴۲۴۲۴	راهنمایی امکانات جدید	در صورت در خصوص امکانات جدید نیاز به راهنمایی دارید	2025-07-15 12:33:09.717953+00	40	\N	f	f	f	f
\.


--
-- Data for Name: base_index; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.base_index (_id, name, "titleEn", "descEn", "titleFa", "descFa", "createdAt", image) FROM stdin;
1	I1	speed of the sales cycle during the analysis period	The speed of the sales cycle during the analysis period, refers to the amount of time it takes for a sales lead to progress through the various stages of the sales process, from initial contact to closing the deal. This metric is important for understanding how efficiently the sales team is able to convert leads into customers and can provide insights into potential bottlenecks or areas for improvement in the sales process.	سرعت چرخه فروش در بازه زمانی تحلیل	سرعت چرخه فروش در بازه زمانی تحلیل، به مدت زمان لازم به منظور بستن و به اتمام رسانیدن فرآیند فروش در بازه زمانی مورد بررسی اشاره دارد. این معیار می تواند به درک ما از عملکرد تیم فروش کمک کند، اینکه تیم فروش در ابن بازه زمانی با چه سرعتی می تواند سرنخ ها و مشتریان بالقوه را به مشتریانِ بالفعل تبدیل کند. همچنین این شاخص می تواند بینشی در خصوص تنگناهای بالقوه یا زمینه هایی به منظور بهبود در فرآیند فروش را در اختیارِ ما قرار دهد	2025-03-04 11:49:39.007715+00	data:image/png;base64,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IALr1v1Oixf/nRb/39/V90d3cccddwokHN9+u4Juve1GWr/+D53dEQtxuHb0eGrQoKHj+oMP3cdtveG4phPynR0yeAQddNCh+lKkYxAOn+nZsmUzXT7oAior26R+zPv2PYV23aUbq7JW07OLnrQemAk3TaKddtrFpwZcAgKZRWDLli301NOP00cfvc8/cD9bldevX8xvOn+hU045g/bZez/rerwPy5Z/Ta/x29KKb5bRypU/qqz169enHXboSrt134NOPvm0wDctyfzpp5/wW9o99Ntvv1rNlJSU0qWXDOE3tcOsa/gABGojAh9//BFNufNW35fReIRj4s3jSLTmEg7Y/yD1XREZ88bfX6Vly5aq62eeMUB9/1SC/yxZ8gXdeNMYlZQXjFNOOZ3atW1PS79eQs8997Tqg2hI7r9/Nsl3MOoBhMNnhl5//WWa/ciD6s4Zpw+gfv1Os3LJD/TIq4eo9AEHHEQjho+27uEDEMgGAp/87z/04IP3OgS8XzsHHngwXcJCX36AgsI77/6f0txt3bo1KAvJj+Y1o66npk2befIsYVXwTTdd5/tjK5kvOP9S6t37eE85XAACtQWBt99+Uy2LyHiaMAmQ752QBglBhENsAEddM1Tl2W23Pen6sRPUZ/lTUVFOw4Zfrr7fzZu3oOn3zbK0hXfdPUkt1Ui+m2683bF8YpdTsrSSD8v8IBwyk65wx5RbSFishAfuf4RatGjpyDHmuqvom2+WK0Y559EnHPeQAAKZRODb776h66+/miorK5OqVlSrQ6+82jevrAE/Omem7z33Rfnhm3T73dSsWXPrlpAU+dFctcrQirRq1Zr22+9A+vLLz+k77qeEkpISumvqA9SyZSurnHx4771/UJMmTWiPPXo4riMBBPINgXfffVvJh0MPPYL23HNv2swa8YsuOlsNI4hwvPzyCzR33iyV58orR9LBBzk1gfPmz6a//e15df/WW+6kLl12VJ8vuPBM1rSXsWFpW5p2j/ESrG7wn40bN9All55LYoDao8e+NPqacfpWZGMQDp+puXbMCJL1toYNG9LsWY97ctx7353qB1RuPDhjjuNH2ZMZF4BAmgjI0p48iz/9tMqqocde+6jlE1lG+fPP9Wp5Y/5jj6ofH53pqhHX0v7799RJFYuB2qDBF9CGDX9a1y+88DLam3+ohFSsXv0TLVw4jz7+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
2	I34	Number of customers lost	The Number of Customers Lost is a key metric in customer management and business performance analysis that indicates how many existing customers, within a specific time period, have stopped using the company’s products or services or ended their relationship with the business. This metric serves as an important indicator of customer satisfaction and loyalty.It is also a valuable tool for monitoring performance and identifying weaknesses in the customer experience. By leveraging this metric, businesses can design programs to enhance customer loyalty and retention, ensuring sustainable growth.	تعداد مشتریانِ از دست رفته	شاخص تعداد مشتریان از دست رفته، یکی از شاخص‌های کلیدی در مدیریت مشتریان و تحلیل عملکرد کسب‌وکار است که نشان می‌دهد چه تعداد از مشتریان فعلی در یک بازه زمانی مشخص، دیگر از محصولات یا خدمات کسب‌وکار استفاده نمی‌کنند یا ارتباط خود را با آن قطع کرده‌اند. این شاخص، یک معیار مهم برای ارزیابی سطح رضایت و وفاداری مشتریان است. همچنین ابزاری ارزشمند برای پایش عملکرد و شناسایی نقاط ضعف در تجربه مشتری است. با استفاده از تین شاخص، کسب‌وکارها می‌توانند برنامه‌هایی برای بهبود وفاداری و بازگشت مشتریان طراحی کرده و رشد پایدار خود را تضمین کنند.	2025-03-04 12:03:21.31764+00	data:image/png;base64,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JEACJKARoFjxQSABEiABEiABEiABkwhQrEwCyTAkQAIkQAIkQAIkQLHiM0ACJEACJEACJEACJhGgWJkEkmFIgARIgARIgARIgGLFZ4AESIAESIAESIAETCJAsTIJJMOQAAmQAAmQAAmQAMWKzwAJkAAJkAAJkAAJmESAYmUSSIYhARIgARIgARIgAYoVnwESIAESIAESIAESMIkAxcokkAxDAiRAAiRAAiRAAhQrPgMkQAIkQAIkQAIkYBIBipVJIBmGBEiABEiABEiABChWfAZIgARIgARIgARIwCQCFCuTQDIMCZAACZAACZAACVCs+AyQAAmQAAmQAAmQgEkEKFYmgWQYEiABEiABEiABEqBY8RkgARIgARIgARIgAZMIUKxMAskwJEACJEACJEACJECx4jNAAiRAAiRAAiRAAiYRoFiZBJJhSIAESIAESIAESIBixWeABEiABEiABEiABEwiQLEyCSTDkAAJkAAJkAAJkADFis8ACZAACZAACZAACZhEgGJlEkiGIQESIAESIAESIAGKFZ8BEiABEiABEiABEjCJAMXKJJAMQwIkQAIkQAIkQAIUKz4DJEACJEACJEACJGASAYqVSSAZhgRIgARIgARIgAQoVnwGSIAESIAESIAESMAkAhQrk0AyDAmQAAmQAAmQAAlQrPgMkAAJkAAJkAAJkIBJBChWJoFkGBIgARIgARIgARKgWPEZIAESIAESIAESIAGTCFCsTALJMCRAAiRAAiRAAiRAseIzQAIkQAIkQAIkQAImEaBYmQSSYUiABEiABEiABEiAYsVngARIgARIgARIgARMIkCxMgkkw5AACZAACZAACZAAxYrPAAmQAAmQAAmQAAmYRIBiZRJIhiEBEiABEiABEiABihWfARIgARIgARIgARIwiQDFyiSQDEMCJEACJEACJEACFCs+AyRAAiRAAiRAAiRgEgGKlUkgkzrMvXv3cCbiNLKFZkOqVAFx3s7ly5dw4sQxXFKfuXLlRliusHjLSoAbN27gxMljOBsRgdDQUOTOnRdp06aLM7Yn5e/cuYMzZ06paxxHUFAw8uR5CJkyZoo3vtHyEijy3FmcOH4Md+/e1e4/W7bsSJEiRbzX4AESIAESIAES8IYAxcobej5w7oYNa7Fx03ocO3ZEE6FhQ8chc+Ysse5sxcplWL58CUTA9C00JBuef/5l5MwZpu9yfO7a9Q8++XQurl+/7tgXGJgGbdt2RrmyFRz79C9Gy0dGnsXc92cqsTqth9A+H3u0ER5//MlY8mO0vEjh5/M+xPbtfzvFL168FDp2eB7p0gU57ecPEiABEiABEjCDAMXKDIpJEOPmzRv4+ut52PTXn6r3KQwiDNILVaF8JQQEpHa6o19++QmLFn+NggULo2mTpzXx2rd/DxYs+EL1WKXC0CFjnHqiRNLemjoeGTJkRIsW7ZBH9VRJz9KChV9ABOeVbr1QqFBRxzWMlr99+xZGjhqEqKirePKJ5ihZsgyuXr0Ckb8dO7ahUaP/oWGDJo74RsvLie+/Pwv/qFjVq9dGzRp1kDJlKo3VqlU/oHDhYlodHBfgFxIgARIgARIwiQDFyiSQiR3mo4/ewdZtW/C/ps1Qt+5jShxSxnkL0kM1esxgXLt2DcOHjYP0Oumb9HbN/+ITJTfPqBj19d2YN+8jrResZ8/XUSB/Icd+GVYbO3YoSpYojRdeeMWx32h5/bpNVM/UY481dsSR4bqx44b+1/M21iGIRsvr91m0SHF07fqqI7580e+1d++ByKuGHrmRAAmQAAmQgJkEKFZm0kykWDJP6s0pYxEeXgOtWrZ/4FWPHj2s9T6Fh1dH61YdncrKcNngIX20uUevvdrfcaxf/x7IqOY6DR402rFP/zJ9+iQcPnIQ48dNU5IWqO02Wv7d996GDB3GNWy5dNliSK/SS116aL1wcgGj5VevXoEl3y9Eu7bPonLlcP3Wtc89e3dhzpxpeLReQzRt+rTTMf4gARIgARIgAW8JUKy8JZgE53/w4RxtyGz0qMkJzhXapnq1PlS9WyIRIhOu2+jRg3Hz1k2MHDFROyTDc4MG99GkRuTGdZMeLulBGvDGcGTPnlMbzjNSXuJNnDQKZ89GYNLEGa7htZ4y6VVq0bytNoznSfmF336J335bA5HFfPkKOF3j/Pl/1TDkQDVkWhkdO77gdIw/SIAESIAESMBbAhQrbwkmwfkDB/VGSEgo2rTuiJWqd+f4saNIFZBKSURBNYfqKW1ulH5bv//+szY3qk2bTqhapZq+2/Epc6lkjtTECTPU0FsATp8+iQkTR6KKKttWneO6SU+Q9Ah1faknihUrabi8xBs8pK/W2zV0yFjX8FpPlvRQyST2JqounpT/6ON3sXXrZgwZPAZZs4Y4XePWrVuQHrb8+Qvi1Z79nI7xBwmQAAmQAAl4S4Bi5S3BRD7/+vVrGDCwlyZWFy9eVJPO0yrBKaFNKj9y5JAmVSIMIl6yyYTwH374Dh3aP4eKFavGutsZb0/GwYP7MWrkJKRPnwEHD+3HjBmTUe3hmmgZxzDjD+rNwhUrlqJTpxdRvlwlw+XlBvr07abd38ABI2Pdz759ezBr9luooSacN3+mjXbcaPnZs6di777dGD58Qqz0DTLnrHcf9SZkjlzo339YrOv36t011r4H7ejSpUuch0sUrxjn/l27N8e5n+WjsZBPNAc+D3weYv6LwqrnIb64Ma/N78YJUKyMM0vSM06qnE+TJkfPfWpQ/3E0bNjUMXH9xx+/x3L1T7lyFdG5U/R/8EWCRIbcFislWSJbbouVwfICT8QmVOXbclesjJYXMRNBSwyxkvrEJVfx/QuL4iDEAPKJ5sDnIZoDn4ekex7iYx99R/zTEwIUK0+oJeE5MulbhsqKFi2hDcfFTHYZdS0KQ9Qwm/TKjB83VXsD0N0eqzGj39SSdLrbY/Vs55dQVuWzMlpe0LnTA1Wr1iNo9nQrjbTR8u70WElqin6vD/GqJfXerbemzPEqDk8mARIggcQmoEs9xcp88hQr85laGlGGuEQcateuh6efahnrWjNnTcH+/Xvxet/BCAvLg3XrfsNXX3+O5s3boEb1OrHKy9uF0gs2edJMLSnn2bNnVMqDYSiv8mF16vhirPKLF3+Dn39ZhR7d+2p5sYyWl4DDhvfXMqHL8KPrJnms5qocVI1VLqsG/+WyMlr+08/ex+bNG/FG/+HIkSOn0yVu3LiONwa8hiJFiqHby72cjhn9QbEySozlSYAEfIUAxcq6lqBYWcfWksj//nsOo0YP0nqLpNfIdfv4k/fw999/oY/K0yRLxOzZsxNz3pmORmrIUIYNXTeRFun1Gj5svHZIknH2699TJQAtopJo9nYtDl1aBg0cpQ3nGS0vAadNnwiZD/bm5FmxMqzrIihpJB5W87w8Kb906SKs+mk5ur/S2ymRqcTSRbBSpapo3+45Lb6nf1CsPCXH80iABJKaAMXKuhagWFnH1pLIMswnk9fTpkmrhv1GO631Jwk25Y27a2pIUIYC06gyuojJ0OHLLskyL168gBEjB6iepyKahOg3LOImaRdGjpiE1Kmds7hLb5akLBg7ZorjmNHy8+d/jA0b16FnD5WAtMD9BKRyfeldE7kSqStcuKh2S0bLb1Sx56lryNI49WMkIJVg0pMlciiSKbLpzUax8oYezyUBEkhKAhQr6+hTrKxja1lkWfPvRzUpXbKu16vXwHEdff6VCEnM3iZJiClDiH37yPBgbkd5vWdH1v+rUvlhx35J0CmJOps1a41aNes69uu9X1WrVtdSPegHjJY/dPgAJNGovFUouaT0eWJXrlzWhiGD1YLMAweOdOw3Wl6W+xkxYgDSBQWpOg9yLNcj4ilDpYcOHcCgQaMQkjX6zUm9HkY/KVZGibE8CZCArxCgWFnXEhQr69haFlnmCU15axwiIs7gYZV9Xda+kyGuNT+v1OYu9XptgJNAyQRzmZeVNm06PKKWrskaEqK9Nbd27a8qyWcONR9riJbDSr9hmQQ/UeWyunz5kprL9aiW80nWCly9+kdVJIXK//S6ti6hp+XlvPfUBPydaiK+TICXRZ2joqLwq0rqGRkZoTLEd4DIW8zNaPnVa1T29SULtazysl5gYOpAba1AkUPJ5yV5vbzdKFbeEuT5JEACJGA/AhSrZNqmks/qy68+0zKwS9JL6fWROVWybE3MXim9ejKn6QuVNf1MxGntrUEZ4pOFmyXJaLp0QXoxx6dI1ecqA7pMhL9z57aW0kEmw0vvVq6cYY5y+hej5e/cuaMtDL1x43q1NuB1LUyWLFnxhFq3UHqyXDej5eX89et/xzKVw0vuTbYg1RNWvVotbYhQ7yXTDnj4B8XKQ3A8jQRIgARsTIBilcwbV4a3pJcnU6Ysak7V/QWW46vW9evXcenSRW3ieXwLN8c8V6Tq3LlIZM6c1bE2YMzjrt+Nlpc5YxJf5C44ONg1XKzfRstLAKmviJmIm5kbxcpMmoxFAiRAAvYgQLGyRzuyFklAgGKVBNB5SRIgARLwcQIUKx9vIN6e7xKgWPlu2/DOSIAESCCpCFCskoo8r5vsCVCskn0TsgIkQAIkYDoBipXpSBnQXwhQrPylpVlPErAfAaZbsK5NKVbWsWVkmxOgWNm8gVk9ErAxAYqVdY1LsbKOLSPbnADFyuYNzOqRgI0JUKysa1yKlXVsGdnmBChWNm9gVo8EbEyAYmVd41KsrGPLyDYnQLGyeQOzeiRgYwIUK+sal2JlHVtGtjkBipXNG5jVIwEbE6BYWde4FCvr2DKyzQlQrGzewKweCZAACXhAgGLlATSeQgJCgGLF54AESIAESMCVAMXKlQh/k4CbBChWboJiMRIgARLwIwIUKz9qbFbVXAIUK3N5MhoJkAAJ2IEAxcoOrcg6JAkBilWSYOdFSYAESMCnCVCsfLp5eHO+TIBi5cutw3sjARIggaQhQLFKGu68qg0IUKxs0IisAgn4KQGmW7Cu4SlW1rFlZJsToFjZvIFZPRKwMQGKlXWNS7Gyji0j25wAxcrmDczqkYCNCVCsrGtcipV1bBnZ5gQoVjZvYFaPBGxMgGJlXeNSrKxjy8g2J0CxsnkDs3okYGMCFCvrGpdiZR1bRrY5AYqVzRuY1SMBGxOgWFnXuBQr69gyss0JUKxs3sCsHgmQAAl4QIBi5QE0nkICQoBixeeABEiABEjAlQDFypUIf5OAmwQoVm6CYjESIAES8CMCFCs/amxW1VwCFCtzeTIaCZAACdiBAMXKDq3IOiQJAYpVkmDnRUmABEjApwlQrHy6eXhzvkyAYuXLrcN7IwESIIGkIUCxShruvKoNCFCsbNCIrAIJ+CkBpluwruEpVtaxZWSbE6BY2byBWT0SsDEBipV1jUuxso4tI9ucAMXK5g3M6pGAjQlQrKxrXIqVdWwZ2eYEKFY2b2BWjwRsTIBiZV3jUqysY8vINidAsbJ5A7N6JGBjAhQr6xqXYmUdW0a2OQGKlc0bmNUjARsToFhZ17gUK+vYMrLNCVCsbN7ArB4JkAAJeECAYuUBNJ5CAkKAYsXngARIgARIwJUAxcqVCH+TgJsEKFZugmIxEiABEvAjAhQrP2psVtVcAhQrc3kyGgmQAAnYgQDFyg6tyDokCQGKVZJg50VJgARIwKcJUKx8unl4c75MgGLly63DeyMBEiCBpCFAsUoa7ryqDQhQrGzQiKwCCfgpAaZbsK7hKVbWsWVkmxOgWNm8gVk9ErAxAYqVdY1LsbKOLSPbnADFyuYNzOqRgI0JUKysa1yKlXVsGdnmBChWNm9gVo8EbEyAYmVd41KsrGPLyDYnQLGyeQOzeiRgYwIrVm9C3rCUKFG8oo1rmTRVo1glDXde1QYEKFY2aERWgQT8kMD3qyLRqus2vP5SOgx/vZofErC2yhQra/kyuo0JUKxs3LisGgnYlMDFy7fR+uXt+HX9ecyfVQZPNMhm05omXbUoVknHnldO5gQoVsm8AXn7JOCHBMbOOIQx0w6hUP4gbFv1sB8SsL7KFCvrGfMKNiVAsbJpw7JaJGBTAr9vuIBmL27FzZv38HTj7PhwSkmb1jRpq0WxSlr+vHoyJkCxSsaNx1snAT8k0Kbbdny34izCK2ZCqaLpMWN0MT+kYH2VKVbWM+YVbEqAYmXThmW1SMCGBGZ9fByvj9qLnNnT4PF6oVoNKVbWNDTFyhqujOoHBChWftDIrCIJ2IDAP7uv4MnntuJ0xA08/mg25MwWqNWKYmVN41KsrOHKqH5AgGLlB43MKpKADQh06bcLny88hVLF0iO8QiatRhcuRGJg93TMY2VB+1KsLIDKkP5BgGLlH+3MWpJAciYwb9FpvNh3JzJlDMCTDbMjIFUKrToUK+talWJlHVtGtjkBipXNG5jVI4FkTuD4qev4X6e/sfdgFOpUy4JC+YIcNaJYOVCY/oViZTpSBvQXAhQrf2lp1pMEkieBPiP2Ys6nx1FQCVVdJVYxN4pVTBrmfqdYmcuT0fyIAMXKjxqbVSWBZEZgqVq2pqVatiYwMCWaPpYNmdVQYMyNYhWThrnfKVbm8mQ0PyJAsfKjxmZVSSAZEbhy9Q4ad9iCzdsuoUr5TChTPH2su6dYxUJi2g6KlWkoGcjfCFCs/K3FWV8SSB4Ehr15AJNnH0GuHGnQ+JHonFVx3TnTLcRFxft9FCvvGTKCnxKgWPlpw7PaJODDBH5Riys/3n6LdoeNlFSFKbmKb6NYxUfGu/0UK+/48Ww/JkCx8uPGZ9VJwEcJNOm4BT+vPY/SavivqhoGfNBGsXoQHc+PUaw8Z8cz/ZwAxcrPHwBWnwR8jMDUuUcxaPx+ZMmcWlu2Jo2auP6gjWL1IDqeH6NYec6OZ/o5AYqVnz8ArD4J+BCBHXuuoH6bzbh46TYeqZEVBfKmS/DuKFYJIvKoAMXKI2w8iQQAihWfAhIgAV8h0Pm1Hfj6+zMoVjgYNSpnduu2KFZuYTJciGJlGJlvnnD16hVERp5FUFAQsmXLEesmT585hRvXr8far+/Il6+A/tXxeePGDZw4eQxnIyIQGhqK3LnzIm3a+P8vyGj5O3fu4Iy6rxMnj6v7DkaePA+pZRfinxNgtLxUJPLcWZw4fgx3797V7j9btuxIkSJ6SQdHRT38QrHyEBxPIwESMJWArAMo6wFmSB+gFlkORXC6VAnGZ7qFBBF5XIBi5TE63znx3r17mDlrCg4c2IfSpcri+ee7xbq5CRNGQOQqvu2tKXOcDu3a9Q8++XQurseQscDANGjbtjPKla3gVFZ+GC0vEjj3/ZlKrE47xXrs0UZ4/PEnY8mP0fIieZ/P+xDbt//tFL948VLo2OF5pEt3f2kHpwIGflCsDMBiURIgAUsIRETe1IYA9x+KQq3wLChSwL1/t1GsLGkOLSjFyjq2iRZ57dpf8fU387TrxSdWAwf1Vr1NaVGjeu3Y96V6cB6t19Cx/9ixI3hr6nhkyJARLVq0Qx7VUyU9SwsWfqH1ir3SrRcKFSrqcfnbt29h5KhBiIq6iiefaI6SJctAetxWrFyGHTu2oVGj/6FhgyaO+EbLy4nvvz8L/6hY1VV9a9aog5QpU2HTX39i1aofULhwMUgdvN0oVt4S5PkkQALeEug7ai9mf3wchfIHoc7DzsvWPCg2xepBdLw7RrHyjl+Sn33hwnlMmDgC6YMzaMNecYnVrVu30K9/D5QpUx7PPds1wXueN+8jbNy0Hj17vo4C+Qs5ysuw2tixQ1GyRGm88MIrjv1Gy2/YsBbzv/gETVTP1GOPNXbEkeG6seOGQnqbhg0di4CA1Noxo+X1+yxapDi6dn3VEV++6Pfau/dA5FVDj95sFCtv6PFcEiABbwn8+Ms5NHt+K4LU0F/jeqHIlMF52ZoHxadYPYiOd8coVt7xS/Kz35s7E4cPHUCrVh3w4UfvxDkUKKIxZswQ1Kr1CJo93SrBexYJy6jmOg0eNDpW2enTJ+HwkYMYP26aWoMqUDtutPy7772tDR0OGzoOmTM7/x/W0mWLtV6ll7r0gAzbyWa0/OrVK7Dk+4Vo1/ZZVK4crsXQ/9izdxfmzJmm9dA1bfq0vtujT4qVR9h4EgmQgAkE1P+HokHbv7Bu00VUU5PVS6hJ60Y2ipURWsbKUqyM8fKp0ps3b8Snn72P1q06ImfOXJg6bUKcYiVzr96e+Sb+17QZ6tVr8MA6yPDcoMF9NKkRuXHdpKdJepAGvDEc2bPn1IbzjJSXeBMnjcLZsxGYNHGGa3itp0x6lVo0b6sN43lSfuG3X+K339bgtVf7w3VS/vnz/6phyIGoUL4yOnZ8Idb1jeygWBmhxbIkQAJmEpgw8zBGvnUQ+fKkw6M1sxoOTbEyjMztEyhWbqPyrYIyJ2nc+OHIlSsM3V7uBX1eVFxDgVu2bNImotet8xhSB6bG3r27IW/YyVt4Deo/jixZ7v+lPH36pBpaHIkqVaqhbZtOsSotPUHSI9T1pZ4oVqwkjJaXgIOH9NV6u4YOGRsrvkyClx4qmcTepMlT2nGj5T/6+F1s3boZQwaPQdasIU7X0IdF8+cviFd79nM6ZvQHxcooMZYnARIwg8Dm7ZfVhPW/1NvO0NYCDMkSPW3CaGymWzBKzL3yFCv3OPlcqU8/+wDbtm1Bv9eHqPQK2XH8+FG8OWVsnD1WP/+yCosXf6PVISAgALlyhuHcv+e03iZJn9ClS3fHXKqDh/ZjxozJqPZwTbRs2T5WvX9YvgQrVixFp04vony5SjBaXgL26dsNISGhGDhgZKz4+/btwazZb6GGmnDe/Jk22nGj5WfPnoq9+3Zj+PAJsdI3yBuUvfu8jJw5cqF//2Gxrq/LUqwDD9jRpUuXWEdLFK8Ya5/s2LV7c5z7WT4aC/lEc+DzwOch5r8oXJ+HNt2247sVZ1G6WACKFoidWiFz5rgXXpZeqpjbp2/XiPmT300iQLEyCWRihtm5cztkbpWkJaj/3+TvkyoX1KTJo+MUK+nNWr/+d+1NvtKly2m9RTJRfOmyRVrvk+Sn6qMmc0t+p4MHlVi9bUCsDJYXTiI2oaHZ3BYro+VFzETQKFb3n0rXfzHrRygy0STIJ5oDnwfffx4++OIkegzejdy50iK83D39r7LTJ8XKCUei/6BYJTpy7y5448Z1jFc5qSQPk8hQqlTR/7dy6tQJbe5SXEOB8V1Rem+mTZ+II0cOoXevAcibN5/bPVDPdn4JZVU+K3d7rPTyci/u9EDFnGhvtLw7PVa5cuXWevviY+POfr13yzUHmDvnsgwJkAAJGCVw9MR1NFDL1hw/fUNbCzBHaPQLREbj6OU5FKiTMPeTYmUuT8ujffPNfKxd96uWRiB/jGzpZyLOYIoaCpScUJ3UpOwUKVIideqEx91//PF7LFf/dGj/HCpWrKomlZ9RKQ+GoXz5SirOi7HqI0OKMrTYo3tfFCxY2HB5CThseH8tE/qokZNixZc8VnNVDqrGKpdVg/9yWRktLxP6ZWL/G/2HI0eOnE7XEDF9Y8BrKFKkmDY3zemgwR8UK4PAWJwESMArAl3f2IVPvzmFCqUzqn8yeBVLTqZYeY0wzgAUqzix+ObOixcvYMTIAZCepoS2sLA8eL3v4ISKQRerVmo+1cNqXpUk4+zXv6caNiyikmj2jnW+Li2DBo7ShvOMlpeAei/Zm5Nnxcqwvm7db/jq68+h348n5ZcuXYRVPy1H91d6OyUylVi6OFaqVBXt2z0nuzzeKFYeo+OJJEACBgnMX3QaL/Tdieyql+rxR7MhpQkrc1GsDDaCm8UpVm6C8oVi165FqVQH6+K8lcuXL+Gn1T+qtAtheDi8BoLTp0flSuGahEkOqzQq67oMHaZMmdLp/ClvjdPeKOz+Sh9NpuTgqNHRWdFHjpgUq9dLerMkZcHYMVMcx4yWnz//Y2zYuA49e6gEpAXuJyCVa4tUiVyJ1BUuXFR2wWj5jSr2PHWNmHPQtEDqDz1FRcOGTdFI/ePNRrHyhh7PJQEScJfASTX017DdZhw8cg0N6oQgj5pf5e3GdAveEoz/fIpV/GyS1ZGIiNNa+oW45lhJ4lB5g1CG9mSIT9/+VW8Gjh4zGMHB6bVkoGnSpNEOybIvkqizWbPWqFWzrl4ce/bsxJx3pqNq1epo07qjY7/R8ocOH4AkGpW3CiWXlL4o8pUrl7VhyGC1IPPAgSMd+42Wv3nzBkaMGIB0akHqvn0GORaOlgn7sqbiIZVQddCgUQjJGvebM46KJfCFYpUAIB4mARIwhUD3Qbvx4ZcnUapYeoRXiH+heiMXo1gZoWWsLMXKGC+fLf0gsZLM62++OUb1XgGlS5dVS9KUgUjM6jUrIMOLkrVdern0LUr1jE1UuaykF6x27UchOZ9krcDVqkcMSKHyP72u8mfl1ovDaHk58T2Vq2qnylklE+BlUeeoqCj8qpJ6RkZGqISnHTR5c1zAg/JStyVLFkLeeJT1AgNTB2prBYocVlU5utrEkaMr5vXc+U6xcocSy5AACXhD4Ovvz6DzazuQOVNqbcJ62jTOow6exqZYeUou4fMoVgkzShYlHiRWUoGTJ09g0eKvsH//XsccLcklJYsgyxqCrptI1ecqA7qUv3PntjaEKPO22rbtrOXB8ra8JChdtPhrbNy4Xq0NeF0LJ4lKn3jiGa0nyzW+0fJyvqSYWPbDd5ogyu8g1RNWvVotbYhQ7yWT/Z5uFCtPyfE8EiABdwicibyJRmoIcO+BKNSplgWF8gW5c5pbZShWbmHyqBDFyiNsyfekmzdv4t/z57S1AINUyoaENpGqc+ci1Zp+WR1rAz7oHKPlZSK+xJf0EcHBCa91ZbS83OulSxe1TPMxM8w/qA7uHqNYuUuK5UiABDwh8NqwPXjv8xMoXCAItcOd11X1JF7McyhWMWmY+51iZS5PRvMjAhQrP2psVpUEEpnAtz9EoH2PfxCULpU2BJgxQ4Cpd0CxMhWnUzCKlRMO/iAB9wlQrNxnxZIkQALuEzh3/pYaAtyCnXuvoFqlzChRJOHefPej3y/JdAv3WZj5jWJlJk3G8isCFCu/am5WlgQSjUDfkXsx+5PjeCh3WjxWy3kheTNvgmJlJs37sShW91nwGwkYIkCxMoSLhUmABNwgsGTlWbR+ebtariyFSgQaimxZvVu25kGXpFg9iI7nxyhWnrPjmX5OgGLl5w8Aq08CJhO4dOU2Grbdgm07L6NS2YwoV9L7ZWsedIsUqwfR8fwYxcpzdjzTzwlQrPz8AWD1ScBkAgPH78e0uUeRM3sabcK6yeFjhaNYxUJiyg6KlSkYGcQfCVCs/LHVWWcSsIbAyl/P4anntmrBGz0SirAc0SthWHO16KgUK2voUqys4cqofkCAYuUHjcwqkkAiELh1+54aAtyMPzdfRFk1/FdZDQNavTHdgnWEKVbWsWVkmxOgWNm8gVk9EkgkAqOmHsT4tw8jNCRQGwIMUBPXrd4oVtYRplhZx5aRbU6AYmXzBmb1SCARCPy+4YLWWyWXeqx2CB4KS5sIVwUoVtZhplhZx5aRbU6AYmXzBmb1SCARCDTt+DfWrP0XpYqmR3jFTIlwxehLUKysQ02xso4tI9ucAMXK5g3M6pGAxQQmzzmCYZMPIEum1NoQYJo0KS2+4v3wFKv7LMz+RrEymyjj+Q0BipXfNDUrSgKmE/hr2yU0UBPWr1+/i0eqZ0WBh9KZfo0HBaRYPYiOd8coVt7x49l+TIBi5ceNz6qTgJcEWry0Dct+ikSxQsGoUSWzl9E8O53pFjzjltBZFKuECPE4CcRDgGIVDxjuJgESeCCBmR8dQ7/R+5AhfYA2BBgclOqB5a06SLGyhizFyhqujOoHBChWftDIrCIJmExg264r2luAly7fRq3wLChSIMjkK7gfjmLlPisjJSlWRmixLAnEIECxigGDX0mABNwiIAssy0LLRQsGo2bVpBkC1G+UYqWTMPeTYmUuT0bzIwIUKz9qbFaVBEwgoA8BZswQgMZq2ZqkGgLUq0Kx0kmY+0mxMpcno/kRAYqVHzU2q0oCXhKIOQRYt1pWFMyXuG8BxnX7FKu4qHi/j2LlPUNG8FMCFCs/bXhWmwQ8IKAPARYvHIzqlZN2CFBun+kWPGhEN0+hWLkJisVIwJUAxcqVCH+TAAnERUAfAsysEoHKEGC6tImXCDSu+5F9FKv4yHi/n2LlPUNG8FMCFCs/bXhWmwQMEIg5BFivRlbkz5v0Q4By+xQrA41osCjFyiAwFicBnQDFSifBTxIggfgI6EOAJdVagA8n4lqA8d2Pvp9ipZMw/5NiZT5TRvQTAhQrP2loVpMEPCQw/f2jGDBuP7JmUWsBqiHAwMCkHwLUq0Kx0kmY/0mxMp8pI/oJAYqVnzQ0q0kCHhDYtPUSGrXbgmvX76B+7RDkDUvrQRTrTqFYWceWYmUdW0a2OQGKlc0bmNUjAS8IPPns31j1278oVzIDKpXN6EUk605lugVr2FKsrOHKqH5AgGLlB43MKpKABwQmzDyMkW8dRM7sabS3AFOk8CBIIpxCsbIGMsXKGq6M6gcEKFZ+0MisIgkYJPDrn+fxePstSKFsSlIr5MgWaDBC4hWnWFnDmmJlDVdG9QMCFCs/aGRWkQQMELh95542r2rdpguoUj4TyhRPb+DsxC9KsbKGOcXKGq6M6gcEKFZ+0MisIgkYIDDszQOYPPsI8uVJh0drZjVwZtIUpVhZw51iZQ1XRvUDAhQrP2hkVpEE3CTw4y/n0Oz5rUirsqrLEGAWlWXd1zeKlTUtRLGyhiuj+gEBipUfNDKrSAJuELh85Q4atP0L23ZeQY0qmVGsULAbZyVtEaZbsI4/xco6toxscwIUK5s3MKtHAm4S6DdmH2Z+eAxFCgShVngWN89K2mIUK+v4U6ysY8vINidAsbJ5A7N6JOAGgUXLz6Jd9+3ImCFAGwIMDkrlxllJX4RiZV0bUKysY8vINidAsbJ5A7N6JJAAgYjIm6jfejP2H47CI2qB5QI+ssByAretHaZYuUPJszIUK8+48SwSAMWKDwEJ+DeBHoP34IMvTqBUsfQIr5ApWcGgWFnXXBQr69gyss0JUKxs3sCsHgk8gMD8RafxQt+dyBYSiEbqLcDUAT6aXj2eOlCs4gFjwm6KlQkQGcI/CVCs/LPdWWsSOHzsGuq32YyTp2+gYd1Q5M6ZJllCYboFa5rNp8Xq5s2buHz5EkJCQq2pPaOSgBcEKFZewOOpJJCMCbTt/g8WL49AhdIZ1T8Zkm1NKFbWNJ3PidWePbswbtworFv/B06ePIH8+Qpg+/Z9Wu3XrFmFf3ZsR4/uvayhwagkYIAAxcoALBYlAZsQmPreUQyasB95w9Kifu2QZF0ripU1zedTYrVo8QJ06NAKd+/eRWBgIIKCgpE1S1aHWI0dOxJjx43ABx98hpYt2lhDhFFJwE0CFCs3QbEYCdiEwK/rz6NJx7+RJk1KNKobkiyyqz8IPcXqQXQ8P+YzYhUZeRZlyhZFqBr2Gzx4OBo3borefXriz/VrHWJ17949NGlaH//+ew7r123xvNY8kwRMIECxMgEiQ5BAMiFw5eodNGy7GX/vuKwlAZVkoMl9o1hZ04I+I1bLli1Bi5ZPYvnyNahVs45W2xde7OQkVrJz9pwZ6N+/txomPI/0wb69crg1TcaovkKAYuUrLcH7IAHrCfQevhfvfHYcJYoEo1qlzNZfMBGuQLGyBrLPiNXMWdPQr18vnDlzySFMcYnVgoVfoWPH1vh7yy4UKVLMGiqMSgJuEKBYuQGJRUjABgQ+W3AKL/XflWxTK8TVBEy3EBcVc/b5jFj99ddG1K4TjtU//YHw8Gpa7eISq969e+DDj97D2YgrCAgIMIcCo5CABwQoVh5A4ykkkMwI7Nx7FY3ab8a/529p+apyZU+eqRVcsVOsXImY99tnxErmTxUqnBvZsmXHe+9+hLJly8NVrJYu/Q5t2j6DevXqY9G3y8yjwEgk4AEBipUH0HgKCSQzAs+8uA3L10SiSvlMKFPcPtNPKFbWPYg+I1ZSxdWrV6JtuxZa7qoqVcJx7do1NTR4Gq9064k/1v6OlSuXI336DNjw51bky5ffOiqMTAJuEKBYuQGJRUggGRMYO/0Qxqh/CjyUDo9Uz5qMaxL71ilWsZmYtcenxEoqtUPlqeqg5lBJPivXrXq1mpg6dSZKlSrjeoi/SSDRCVCsEh05L0gCiUZg+ZpzeObFrciQPkBLrSCfdtooVta1ps+JlV5VSb+wadMG7N23B3ny5EXxYiVQokQppEiRvNZj0uvDT/sRoFjZr01ZIxIQAhGRN9G4wxbs3ncVj9TIigJ509kODMXKuib1WbGyrsqMTALmEKBYmcORUUjA1wh0VW8AfqreBCxTIgOqlMvoa7dn2v0w3YJpKJ0CJZlYRUVFOd2I0R9BQck/OZvROrO8bxGgWPlWe/BuSMAMAu+qXFW9VM6qXDnSqCHAUDVKYkZU34xBsbKmXZJErC5duohcYVm8qtHVK3e9Op8nk4C3BChW3hLk+STgWwTWbrqAJzpvxe0797R5VdlCAn3rBk2+G4qVyUD/C5ckYnXl6hU0bFjXqxr98fsmr87nySTgLQGKlbcEeT4J+A6B8xdu4Ylnt2Lz9kuoXjkzihcO9p2bs+hOKFbWgE0SsbKmKoxKAolLgGKVuLx5NRKwkkCXfrvw+cJTtlqyJiFeFKuECHl2nGLlGTeeRQKgWPEhIAF7EHjrvaMYPGE/cmRLg4Z1QxCQysYTq2I0GcUqBgwTv/qsWJ0//y+OHj2Cc+ciERaWGw89lB+csG5iyzOU1wQoVl4jZAASSHICP6is6s1VdvXAwJRoWCdEWw8wyW8qEW6A6Rasg+xzYrVo8QJMmDAG27b97VTrlClT4umnmqN//0FMEOpEhj+SigDFKqnI87okYA6Bw8euafOqDhyOQs2qmVG0oP3nVenkKFY6CfM/fUqspkyZgCFDB2i1lLUCJSFopoyZcOr0SWzevAknThzXeq1+XP4zKlasbD4NRiQBAwQoVgZgsSgJ+CCBVi9vx/crz6Jk0fR4uGImH7xD626JYmUdW58RqwMH96N8+eLIqETqi/kLUKtWXada3759Gx9//D5e6/UKChUqgr+3xF7yxukE/iABiwlQrCwGzPAkYCGB4W8exKTZh7V8VTIEmDKlf8yr0pFSrHQS5n/6jFjNm/cJXuzSGR9+8Blatmwbb0379euFmbOm4fCh08iWLXu85XiABKwmQLGymjDjk4A1BL787jSe670TadOmRIM6oQjNktqaC/lwVIqVdY3jM2I1d+4cvPpaN+zZfURbGzC+Kn+76Bu0b98SO3ccRL58+eMrxv0kYDkBipXliHkBEjCdwNadl/Gkyld19txN1ArPgiIF/HMVD4qV6Y+WI6DPiJXMoapVuyqWfr8Sdes+6rhB1y8TJ47BtOlTcOL4OddD/E0CiUqAYpWouHkxEvCawM2bd/Hkc1vx6/rzKF0sPapW8K95Va4AmW7BlYg5v31GrO7du4c2bZ/BtWvX8OUX36ou2rSxanjy5AktY/tLXV9B91dei3WcO0ggMQlQrBKTNq9FAt4TkDUAZS3AsJwqX5UaArTzOoDu0KJYuUPJeBmfEavDhw9h1qzp2vwpeeOvdOmysWrz888/4fTpU2jVqp36C+E80bBDh86oXq1mrHPsvOPMmdM4deoEbt26qeab5UDevPmQKlWqeKt8+fIl9WblMVxSn7ly5UZYrjBVPiDe8jdu3MCJk8dwNiICoaGhyJ07rxLedKaVv3PnDs6cOaWuIW97Bqsh4Ie0t0Dju4DR8hIn8txZ1bt5DHfv3tXuX+bluT478V0vof0Uq4QI8TgJ+A6BWR8fw+uj9iEoXSo1ryoEWTP737wq19agWLkSMee3z4jVihU/4OlmTTyu1ZzZ76NDh2c9Pj85nXhRLWL9zTfz8M8/W51uO3v2nGjdugMK5C/ktF9+rFi5DMuXL4H0DOpbaEg2PP/8y8iZM0zf5fjctesffPLpXFy/ft2xLzAwDdq27YxyZSs49ulfjJaPjDyLue/PVGJ1Wg+hfT72aCM8/viTseTHaHmRws/nfYjt253zoRUvXgodOzyPdOm8n1dBsXJqOv4gAZ8lsGx1JFp02abdX51qWVAon/d//322sgZujGJlAJaBoj4jVhcvXsCePbsN3Lpz0YIFC6lelWzOO234S3peZrw9GYcPH0TlyuGoXCkcQcHpsXXrZvz++89InTo13ug/DMFqn7798stPWLT4axQsWBhNmzyNzJmzYN/+PViw4Auth2vokDFOPVHHjh3BW1PHI0OGjGjRoh3yqJ4q6VlasPALiOC80q2XSnlRVA8Po+Vv376FkaMGISrqKp58ojlKliyDq2phbpG/HTu2oVGj/6Fhg/uSbbS83Nj778/CPypW9eq1UbNGHfUqdSps+utPrFr1AwoXLqbVwVEBD79QrDwEx9NIIBEJ7Nx3Fc1e2IpjJ66jYpmMKF8qQyJe3bcvRbGypn18RqysqZ79okov1fsfzNZyeXV/pY9TBb/66jOsW/87nnqqBerUjn4BQHqoRo8ZrM1dGz5snFq2IY3jnA0b1mL+F58ouXlGvTBQ37F/3ryPsHHTevTs+bpT75cMq40dOxQlS5TGCy+84nF5/bpNVM/UY481dsQRaRw7biikt2nY0LEICIjuqjdaXr/PokWKo2vXVx3x5Ytet969ByKvGnr0ZqNYeUOP55KA9QSuXb+rSZVMVi9SMAi1qmax/qLJ6AoUK2say2fFShKCHj5ySOshKZC/IHLkyGkNgWQWdcvfm/DXXxu0XhgZ1oq57d69E++8Ox3VHq6pcoG11w4dPXpY630KD6+O1q06xiyuCczgIX20uUevvdrfcaxf/x5aotbBg0Y79ulfpk+fpNrlIMaPm6YkLVDbbbT8u++9DRk6HDZ0nNZ7pseWz6XLFmu9Si916QG9fkbLr169Aku+X4h2bZ/VevVixt+zdxfmzJmGR+s1RNOmT8c8ZPg7xcowMp5AAolK4OUBu/DJ16eQM3saNKitFlcOcJ6bm6g342MXY7oF6xrE58RKlq0ZMXIIvvzyc4hc6VvWrCHo07sfunV71fEfdP0YP6MJ7Ni5HXPnznTqgdq2bQs+/OgdTSJEJly30aMH46aa/D5yxETtkAzPDRrcR5MakRvXTXq4pAdpwBvDIXO6jJaXeBMnjcLZsxGYNHGGa3itp0x6lVo0b6sN43lSfuG3X+K339ZAZDFfvgJO15DFvUeOGogK5SujY8cXnI4Z/UGxMkqM5Ukg8QhMnHUYI6YcVNMi1GR1JVVZMnGyekz6FKuYNMz97lNitXfvbpXLKhxXrlxGYbVsTblyFRCYJg3+XL8WBw8d0GpeoUIlrFr5W5zpGMxFk7yiCbO5al6RiOnAASOQJUtWrQIy70rmRrVp0wlVq1SLVSmZSyVzpCZOmKH+by5AvXV5EhMmjkQVVbatOsd1k54g6RHq+lJPFCtW0nB5iTd4SF9NjocOGesaXuvJkh4qmcTepMlT2nGj5T/6+F1tztmQwWMgQh5zu3XrFqSHLb/qBX21Z7+Yhwx/F7GKupEW78ycavhcnkACJGAdga+WnMGzvXZoF3isVggeyh07fY91V08ekSlW1rWTz4jVzZs3Ua16RW1S9ty5n+CpJ59xejPs1KmTShzewfjxo/DiCy9j6tSZ1lFJJpGlh0qG+mQi+341GV1kqnOnLlraAr0KMiH8hx++Q4f2z6mFq6vqux2fMhH+oFqncdTISUifPoMS2P2YMWOy03Cio7D68oN6s3DFiqXo1OlFlC9XyXB5idWnbzeEhIQqARwZM7T2fd++PZg1+y3UUBPOmz/TRttntPzs2VOxd99uDB8+IVb6Bplz1ruPehMyRy70V5P8XTe9F8p1f3y/f9xQE00aFETLJmmQPvj+MEOJ4hXjPGXX7s1x7mf5aCzkE82Bz4Pnz8P2PXfw6vArKq3MPZQtEYDC+VKpKQehcf69E7mIa/OX8gO7p0N8z1pcXLjPPQI+I1YbNqzHI/WqY+bb76Jz5/iHaF54sROWLFmE06cuOImXe9W1V6lvFszHunW/aTmapGYPh9fA00+3choqFQkSGXJbrJRkiWzFnKcVk1ossTJYXmKJ2MgbnO6KldHyImYiaFaL1ZEzYfjxz+jcablzpUSrpmnQQglWapUaLL5/WVEcop8m8onmwOfB3Ofhj/V/4dURV7Br3x2VUiEVyimxks1fRCmapvv1pVjpxMz99Bmxeve9WejVqzsOHTyl5u7kiLeWMvfquec7qPxE+1CwQOx8TfGeaOMDkvRT8jWtVZKVRr319/LLrzmGwNztsRoz+k0tSae7PVbPdn4JZVU+K6PlpRnc6YGqVesRNFOS6El5d3qsJEFqv9eHaPE9/aOLSjshPVZXr4fi2vU7WpiSRdOja4fceL5Nbk/D8jwSIAEPCXTo+Q8WLotAXjX0V18NAXKLnwCHAuNn4+0RnxGrxd8tVMknm+Pvv3ejSOH7OZJcK/jOuzPRu3cPHD0SoQ0nuR7359/6G2+NGz+BBvUf11BIj9ZXX3+O5s3boEb1OrHwvDllLE6qzOeTJ83UegDPnj2jUh4MQ/nyldCp44uxyi9e/A1+/mUVenTvq+XFMlpeAg4b3l/rZZPhR9dN8ljJXLHGKpdVg/9yWRkt/+ln72Pz5o0qn9fwWG+T3rhxHW8MeA1FihRDt5d7uV7e0G8ZNvxtW2UlmNWx+8BV7Nl/Fddv3NViVC6XES+1z4O2T/NtVkNQWZgEPCQwZNIBTHnnCDKrSeoyWT29mrTO7cEEmG7hwXw8PeozYiUJQvM+lA3du/fC2DHRb6i5VkrWEWzYqK6WgmHnjoOuh/3+tyz5IhOzc4flUfI5UOOxZ89OzHlnOho1bKrWWWwai5FIiyzxMnzYeO2YJOPs17+nlifrlW69Y5XXpWXQwFHacJ7R8hJw2vSJOKJSabw5eVas4VxdBFupdBEPq7QRnpRfunQRVv20XK0n2dspkanE0kWwUqWqaN/uOS2+p3/oYlXt4VpaiMtX72CPEqzdSrBksVfZaoVnUYKVG083zq795h8kQALmE5j18XG1XM1elfA4hbZcTS6VXoFbwgQoVgkz8qSEz4iV3Lwswvzdd9+iffvOKvv249raf3r+qj//XIdhwwbit99/wfRps9VSLC95Ut9kf46kEti4cT3atO6oDcXFrJAsUj1p8igtqack95Tt33/PYdToQShatARedkmWKTI7YuQA1fNURJMQPZaUlzQKI0dM0jK56/vlU3qzJGXB2DFTHMeMlp8//2Ns2LgOPXuoBKQuw7nSuyZyJVJX+L+eS6PlN6rY89Q1ZGmc+jESkMr9S0+WyKFIpsimN5urWOmxLl25rfVe7T4QpdZxjBashnVD0KVdHjR6hMMTOid+koAZBL5ZGoFOr/6jheJyNcaIUqyM8XK3tE+JlbwZ+KKanP7Ngi8d9y9iJQKgr1n3ctcemDx5muO4v33588+1+OLLTzTpcO1R+v77b/HT6h+1LOqSTV3fJCGmvCXXt89ghIXdn/uj9+zI+n9VKj+sF9cSdEqizmbNWqNWzbqO/XrvV9Wq1TWx0w/IMjFGyh86fACSaFTeKpRcUvqiyJIyQsQtWC3IPHDgSMd+o+Vv3ryBESMGIF1QkKrzIMdyPZLZfeasKTikUncMGjQKIVnjflNIr1dCn/GJlX7excu3td4r6cW6ffuetvupRtnxYrvcqKvWK+NGAiTgHYHf/ryARu2i37StVjkzShQO9i6gn51NsbKmwX1KrKSK8jr8/Pmf4o+1v6tElOtVjqWjKsljfvWWVUm1xEpvlTKgsjUkkklUkYO3334TIhsyAbtihcrapHPJyH7gwD4tk7lMyk6bNp2jRjLBXCZ0y75H1NI1WUNCtLfm1q79VXtR4PW+Q7QcVvoJUdeiMFHlsrp8+RJqq6VxJOeTrBW4WkkbkELlf3pdu7an5eW891Suqp0q+7pMgJdFnaOiovCrSuoZGRmhMsR3gMhbzM1o+dVrVPb1JQu1rPKyXmBg6kBtrUCRQ8nnJXm9vN0SEis9/oVL9wXrzp1owWr9VE7Vg5Ub4RUy6cX4SQIkYIDAHtUjXLf5JpVW4TYql82IsiW5BqABfFpRipVRYu6V9zmxcu+2/bvU9evXsFL1Ev3xxy/asjRCI1WqVNqE8//975lYuZvkuMxp+kJlTT8TcVqTV1msWZaMkSHFdOmCpIjTJlL1ucqAvn//Xty5c1stYpxS9XapydiqdytXzjCnsvLDaHmZDyYLQ8uwpkwol03ycD2hetqkJ8t1M1pezl+v1k1cpnJ4yb3JFqR6wqpXq6UNEeq9ZNoBD/9wV6z08Ocv3vqvBytKTd6PFqxnW4fhBfUGIReG1SnxkwQSJnD+4m1NqvYfilK5qjJAXhbhZpwAxco4M3fO8GmxkqFB+Y+iJJPkFpuA9O7JMKlkExdGIj8JbTKkeunSRW3iuTvlRarOnYtUPWFZnfJjxXcdo+WlDhJf5C44OOFufKPl5T6lviJmejb6+O7d6H6jYqXH//dCtGDJm4RQfpUyZQqVniFMS9FQpnh6vRg/SYAE4iFQv81mrN14AcXV0F91NQTIzTgBplswzszdM3xOrPbs2YVx40Zh3fo/VBqAE8iv1nqTnFWyrVmzCv/s2K5e9ffuNXl34bAcCTyIgKdipceMPH9Lm+Quc7BkS51aBCu31oNVokjCkqnH4ScJ+BOB9j3+wbc/RCBPrrTaG4D+VHcz60qxMpOmcyyfEqtFixegQ4dWWo6jwMBAbegmqxoe0sVq7NiRanLzCHzwwWdo2SJ6uRPn6vAXCSQeAW/FSr/Ts+duanmw9h2M0nalTZtSkyuRrKIFYw/T6ufxkwT8jUDvEXvxzqfHkTFDAJqpFCbS28vNMwIUK8+4uXOWz4hVZORZlClbFKFqSGvw4OFo3LipWvqkp7YAsy5WMgzUpGl9LYXA+nVb3Kkfy5CAZQTMEiv9BiMiowVL5o3IFqwSHMr8KxGsQvnuv4ygl+cnCfgTgfEzD2PUWwfV28IqNc9TuZA2TcJTH/yJj9G6UqyMEnO/vM+I1bJlS9Ci5ZNYvnyNesW/jlYDWRfwz/VrHT1WsnP2nBlq8dzeapjwvMqsy/ko7jc1S5pNwGyx0u/v9NmbWqLRA4ejBStTxgDHEGG+PGn1YvwkAb8h8OGXJ9F90G6tvs2b5kDG9NFrAPoNAAsqSrGyAOp/IX1GrGbOmoZ+/Xqp1/ovOYQpLrFasPArlfuoNf7esktblsQ6NIxMAg8mYJVY6Vc9FXFDe4vw0NFr2q6sWVL/14MVps0v0cvxkwTsTGDpT5Fo+dI2rYpPNsyOEPX3gJv3BChW3jOML4LPiNVff21E7TrhWP3THwgPr6bdb1xiJesEfvjRezgbccUp91J8FeR+ErCKgNVipd/3yTPRgnX4WLRgZQ8N1Hqw5E1CLt2hU+KnHQnETABar0ZW5M/LIXEz25npFsykeT+Wz4iVzJ8qVDg3smXLjvfe/UgljiwPV7FauvQ7bdmbevXqY9G3y+7Xgt9IIAkIJJZY6VU7ceq6muQehSPHowUrp1oP7dlWYejcUnqwuDaazomf9iAQU6oql8uk8lVx6ofZLUuxMptodDyfESu5ndWrV/jyHLcAAAIFSURBVKJtuxZa7qoqVcIhiy6fOXNarRvXU8vEvnLlcqRPnwEb/tyqZWO3BgmjkoB7BBJbrPS7OnZSBOsqjp2ITqwaGhKIZ5VcdVaSlZ9zsHRM/EzGBGJKVYXSGVGhNLOqW9GcFCsrqKr1Sa5e+S8FtDXxDUfdofJUdVBzqCSfletWvVpNTJ06E6VKlXE9xN8kkOgEkkqs9Iq6ClaWTKk1uRLJKpSfQyY6J34mLwKUqsRrL4qVNax9Tqz0akr6hU2bNqjFg/cgT568KF6sBEqUKOVYmFcvx08SSCoCSS1Wer1dBSuDemNKHyIsVoh5sHRO/PR9ApSqxG0jipU1vH1WrKypLqOSgHkEfEWs9Bq5Cla6dKkcQ4SlijKTu86Jn75JgFKV+O1CsbKGuU+I1eLvFuKXn9fg6LEjKFyoCBo0aASZoM6NBHyZgK+Jlc7KVbACU6d0DBGWLckJwDonfvoOAUpV4rcF0y1YxzxJxer27dt47rn2kNxUrtsr3V7FxIlvue7mbxLwGQK+KlY6IFfBkuU/ZIJ75xa5UKlsRr0YP0kgSQlQqpIGP8XKOu5JKlZz3nkbfdSyNTIZvX//QdqCy3v37sboMcNx+PAhfL9kBR555DHras/IJOAFAV8XK71qroIl+9s1y4WOSrBqVsmsF+MnCSQ6AUpVoiN3XJBi5UBh+pf/AwAA///LRFXUAAA9rElEQVTtnQecFEUWxh85Sc5JMiKioiBRzIoC6okZFUx3ogIqOecgICCgiAHjiZ4B9RDTKZ7iAQoiYCSJSIYlxyVefbXU2DO7szu9O7Xb0/3V77c7M93Vb6r+r6b766pX1bkO7D9xUnIo1a5TRfLkySNLvv9FihQpEirFTz8tl6bNGsrVV7eVd9+ZHdrONyTgJQKPde8s85Y3lubNWnmpWFHLsn7TYVn5+0FZt+FQKE/7NuWk082V5IpWpULb+IYEsoPAvG93y9V3LNFfdV6DYnJeg6LZ8bX8jlMEdu9Okv5dCsmZ9c4nkzgTyJVTwmrPnt1SqXIp6d9/iAxQf5Gp/lk1JW+evLJ8+crIXfxMAp4gkGjCykDbsj1ZVq09KKvV38lTt1VtLi+jBVa7K8qYbHwlAWsE5v5vp1zbaam2T1FlDXO6hims0sWTpZ05JqyWLftBWrRsJC/OeE1uvfWOVJXo9siD8uqrL8ruXcmp9nEDCXiBQKIKK8Nu1+6jsuoPJbDU3+HDJ/Tmyy4sJZ1uqig3tStvsvGVBOJK4OmX10vvkau0TYqquKJ1ZYzCyhUuV5lzTFgtWvStXHJpcyWe3pQb29+SqtD9+veSKVMmiOpRS7WPG0jACwQSXVgZhgcOHtfiCr1Ye/cd05tbNC4hHW+uKHfdWNFk4ysJZJlAlwG/yUv/2qTtNDmvuDQ447Qs26SBzBOYOvKMzB/MI6MSoLCKioY7SCB9An4RVqaWx46dTOnBUgJr+44jevN5ZxeVO26oqP4qSLGieU1WvpKAawLX3r1U5n6zUx93SYtSUvP0Qq5t8ID4EqCwii9PY43CypDgKwm4JOA3YeWs/u9/HtJxWBs3H9abq1UpKB1OCawavCA6UfF9BgSOHj0pl968WH74aZ/O2fbyslK+bP4MjuLu7CBAYWWHco4Lq3r16kvZsuVS1W7t2jWyYcN6adXqklT7sOGTj+emuZ0bSSC7CPhZWBmGG7ck62HCNSoOC6lIkTyhHqzG5xYz2fhKAmkSWP7rfrntoR9l3fpDUqhQHmmnJkkUPY09n2nCyoGNFFZ2oOe4sMpstRh7lVlyPC5eBIIgrAyrpF1H9SzCNesOSnJyStzjjW3L6yHC1peUNtn4SgIhAh98ul069/1Vx+2VKZVf2qoZp3ly5wrt55ucJ0BhZccHOSasDh06JOvWrc10rdDTxUQCOUkgSMLKcN5/ICXQHTMJTaD7JS1K6l6sDioOi4kEQODltzbJw/1/0zBOr1xQrZNG8e3FlkFhZccrOSas7FSHVkkg+wgEUVgZugh0h7jCcg3bk1IC3c+sU0Ruuba8XqqBgcmGVPBeJz63TgaNW6MrXk+1iRaNSgQPQgLUmMst2HMShZU9trTscwJBFlZO165V8TNYbBQruyMVLJBbbobAUkOFXNHdScrf79GDOVAJqhlvbNQVbXROMTm3PldT96rXKazseYbCyh5bWvY5AQqrcAdjiQaILPwdUEOGSC0vKCE3q8VGb2pXTkoWzxd+AD/5hgAeTzNw3GpZvGyv5MuXW5qdX1zq1Cjsm/r5sSIUVva8SmFljy0t+5wAhVXaDj5y9ESKwFJLNmxSswqRKpYvoAXWjW3LSWPVk8HkHwJPvbReBoxdLRgehp/h37KluZyC1z1MYWXPQxRW9tjSss8JUFhl7OCt21N6sfDgZ6zwjtSqaUnBMwnbqqn3XBMrY4ZezbFF+XaQ6qWa+d4WXcRzziwqXILDq95KXS4Kq9RM4rWFwipeJGkncAQorGJ3+WG1RAOGCP/ceEg2bk7pxcqbL5da16isnoaP9Y24snvsPHM656df7ZCBY9fILyv3S/FieQXxVNWrcCX1nPaLm++nsHJDy11eCit3vJibBEIEKKxCKFy92aHWxPpz42HZoFZ1N4/OwUrc7a5IEVmtL+bUfFdAsznzuGl/yLCJv+tvrVWtsDRSC8WeVjhPNpeCXxcPAlxuIR4UU9ugsErNhFtIICYCFFYxYUo3E2Kw1qnZhBBZ+049ALp+3dNShgrVcCHjsdLFl60716qYOcz6e/+TbZI3by7dS3WW8hVT4hKgsLLjOworO1xpNQAEKKzi5+Rjx0/qXiwMFWLZBjxfDonxWPFjnFlLJ5UrpqoA9akv/qknI1QoV0CLqvJlGKCeWaZeOY7Cyo4nKKzscKXVABCgsLLjZAS5Y6hwnRJZZlYhekjMUOFlLUtJBT7E1w78CKvvzNkqmPW3aOlevadBvdN0L2JuPpomglRifqSwsuM3Cis7XGk1AAQorOw72cRjoScL75GwTtKFTUrIhWqNLP2q3jPFl8D8xbu1oMLz/pCqViooEFUVVW8Vk38IUFjZ8SWFlR2utBoAAhRW2etk9F6tV7FYW7Ylh0QWSoCLvhFYV11UWipV4MU/s575Q83cxLDf9Fc3aBNlSuWTM+ucxsU+MwvU48dRWNlxEIWVHa60GgACFFY55+TtO4/I5q3JslmJrM1bj8iJEykxWSgR1lK6SK2VdZWaXdiqKXuzYvHSkSMntKDCsN829ezHAuqxRPWVoEIvVT41DMvkPwJcbsGeTyms7LGlZZ8ToLDyhoMRk7XplMjCgqT79h8LFaxE8bxycbMUkcXerBCW0Jtde47JG+9vkddnbZalP+/T2+vWKiyY7cdHEIUw+fINhZU9t1JY2WNLyz4nQGHlPQej52rztiNaaGHI0KyTZUqKHhgMGzZvhL/iUjmgw4Yr1hzUggqiCktdIFWuWED3UmFolcn/BCis7PmYwsoeW1r2OQEKK+87eOfuo3rIcJMeMkzWz7NzlrpalYIhkdW8cXHdU+Pc77f3eFgyxBT+8ExHJCyfULt6Yalbkw9N9pu/06sPhVV6dLK2j8Iqa/x4dIAJUFgllvMPHT4hW7erXqydRyVJxWglqdejp8SFqQkeqwOB1eJUjxZ6tfywtMA7c7ZpMfXJl0mmqvo5jRBU7KEKIQnUGwore+6msLLHlpZ9ToDCKrEdfOzYSdm244geLoTIStp1RA4cSHlQtLNmTc8vrocNMXxYr3ZhqXl6Ic+LLSxNseD73TJ/8R5BL9WSH1PWoSpYMLcqf2HdQ4UZf0zBJUBhZc/3FFb22NKyzwlQWPnPwbv2HNWz4lIE11HZrT6nlapXLaR7fCCyalZTf3hVfzXU+yKFsv+5eZjVN//7PTJ/0W75Wgmped/uCit2CfWg5Fqqdwo9VEX4XL8wNkH+wOUW7HifwsoOV1oNAAEKK/87OVkJFiw/gL+t6g8zDjELMb2EB0rXVA8nDoktJbiqqMDwQgXzqL/cp/5S3hdU2/Lni205g73qWYoQfNuSjupeNi3+VJnSElIoH8pRtnR+Kaf+Tq9c0PO9bOkx5T47BCis7HClsLLDlVYDQIDCKgBOTqOKx9XMw337j8teJbIgtPbuO65f9x3A+2OCZ+u5SXny5AoTW04Blqyembgdwk4JquTklGDzaLbLKAGFldHxDD8IKog4JhJIjwCFVXp0Mr+Pwirz7HhkwAlQWAW8AUSp/j4Vp6UFF4SXElp7lQg7nHxc8KDp4+rvmFpmS7+e+uxc3DSKSb0Zj/IpqBbuhGBKec2jXyGi8OzE/PkppNLjx32pCVBYpWYSjy0UVvGgSBuBJEBhFUi3x73SJ1RHlFNohQSYEl55lFYqWEAJKCWm8qqeLSYSiCcBCqt40vzLFoXVXyz4jgRcEaCwcoWLmUmABDxGgMLKjkMorOxwpdUAEKCwCoCTWUUS8CkBLrdgz7EUVvbY0rLPCVBY+dzBrB4J+JgAhZU951JY2WNLyz4nQGHlcwezeiTgYwIUVvacS2Fljy0t+5wAhZXPHczqkYCPCVBY2XMuhZU9trTscwIUVj53MKtHAj4mQGFlz7kUVvbY0rLPCVBY+dzBrB4J+JgAhZU951JY2WNLyz4nQGHlcwezeiTgcwJcbsGOgyms7HCl1QAQoLAKgJNZRRLwMQEKKzvOpbCyw5VWA0CAwioATmYVScDHBCis7DiXwsoOV1oNAAEKqwA4mVUkAR8ToLCy41wKKztcaTUABCisAuBkVpEEfEyAwsqOcyms7HCl1QAQoLAKgJNZRRLwMQEKKzvOpbCyw5VWA0CAwioATmYVScCnBLjcgj3HUljZY0vLPidAYeVzB7N6JOBjAhRW9pxLYWWPLS37nACFlc8dzOqRgI8JUFjZcy6FlT22tOxzAhRWPncwq0cCPiZAYWXPuRRW9thmm+WTJ0/Kli2bpGLFylG/c8vWzZJ8+HDU/dWq1Ui1Lzk5WTZuWi/bt22TMmXKSOXKVaVgwUKp8pkNbvMfP35ctqpybdy0QQoXLiJVqpwuxYsVN+ZSvbrNDwNJO7bLxg3r5cSJE7r8ZcuWk1y5cqWynZkNFFaZocZjSIAEvECAwsqeFyis7LG1bnnXrp2yaNEC9bdQIK4GDhwZ9TvHjh0mEFfR0qSJ08N2/frrT/Lqay/IYYcYy5+/gHTocLece855YXnxwW3+pKTt8sKMp5Ww2hJm64rLr5Y2ba5PJX7c5ofIe33mS/Ljj0vD7Nerd5Z0vOs+KVSocNj2zHygsMoMNR5DAiTgBQIUVva8QGFlj601yz8sXSwLF3wjq1av0IIKX1S6VJl0hVX/Ad1Vb1NBadniotTlUj04l1/WOrR9/fp1MunJx6Vo0WJy8813SBXVU4WepXdnvSkQOA8/9JjUqlU30/mPHTsqw0cMkIMHD8j1190k9eufLQcO7JfP/vOR/Pzzcrn66mul9VVtQ/bd5seBM2ZMk5+UrRaqvhe2vFhy584ji7//Vj7//GOpXfsMXYfQF2TyDYVVJsHxMBIgAU8Q4HILdtxAYWWHq1Wrg4f01vYbNWoqFzRuJhMmjpKSJUvJwAFp91gdPXpUevfpKmef3VDuvadzhmWbOfNlWbR4oXTr1ktqVK8Vyo9htdGjB0v9MxvI/fc/HNruNv93382XN958VdqqnqkrrrgmZAfDdaPHDBb0Ng0ZPFry5s2n97nNb8pZt0496dz5kZB9vDFl7d69v1RVQ49ZSRRWWaHHY0mABHKaAIWVHQ9QWNnhatXqmjUrpUaN2qoXJrf+nh49H0pXWEFojBo1SFq1ulTa33BrhmWDCCumYp3SEmpTpoyXP9b9Lo+PmSz58+fXttzmf+75p/TQ4ZDBY6REiZJh5Znz0Qe6V+mBf3QVDNshuc0/d+5nMvvDWXJHh3ukceOmYfZXrPxVpk+frHvo2rW7IWyf2w8UVm6JMT8JkICXCFBY2fEGhZUdrtlqVQurEqrHKkqM1Zo1q+SppyfIte3ay2WXXZVu2TA8N2BgDy1qIG4iE3qa0IPUr+9QKVeugh7Oc5Mf9saNHyHbt2+T8eOmRprXPWXoVbr5pg56GC8z+We99y+ZN+9LefSRPhIZlI+4tOEj+st5DRtLx473p/p+NxsorNzQYl4SIAGvEaCwsuMRCis7XLPVakbC6ocfFutA9EsuvkLy5c8nK1f+Jphhh1l4V13ZRvd2mQJjduHYccPlgguaS4fbO5nNoVf0BKFHqPMD3eSMM+rr2Yhu8sPQwEE9dW/X4EGjQ3bNGwTBo4cKQext2/5Nb3ab/+VXnpNly5bIoIGjpFSp0sa0fjXDotWr15RHuqUMqYZlcPGBwsoFLGYlARLwHAEKKzsuobCywzVbrWYkrP771efywQfv6DLlzZtXKlaoJDt27tC9TVg+4R//6BKKpfp97WqZOvUJad7sQrnlljtT1ePjT2bLZ5/NkU6d/i4Nz20kbvPDIMpbunQZ6d9veCr7q1atkGnPTJKWKuD8phtv1/vd5n/mmSdl5arfZOjQsamWb8Dsye49HpQK5StKnz5DUn0/xJKbNG95Yzmz3pmpDilRokyqbdiAmThpJeZPoUI+KRzYHtgenOcJW+3htadaOr+G7+NEgMIqTiBz0kxGwgqz/BYu/EbP5GvQ4FzdW4RA8Tkfva97n7A+VQ8VzI31nX7/XQmrp1wIK5f5wQnCpkyZsjELK7f5Icwg0Cis/mqVtk7M5htoP4UEhWEKB7aHxGgP/bsUUjeG55ufMV/jRIDCKk4gc9JMRsIqWtnQezN5yjhZt26tdH+sn1StWi3mHqh77n5AzlHrWcXaY2Xyoyyx9EA5A+3d5o+lxwqLqfbuNSgampi2cygwJkzMRAIk4EECuAmgsLLjGAorO1yz1WpmhRUK+emnH8on6u+uO++V889vooLKt6olD4ZIw4aNpFPHv6eqB4YUMbTYtUtPqVmztuv8MDhkaB+9EvqI4eNT2cc6Vi+oNaiuUWtZXXVqLSu3+V/75wxZsmSR9O0zVMqXrxD2HcnJh6Vvv0elTp0z5KEHHwvb5/YDhZVbYsxPAiTgFQIUVvY8QWFlj222WY6HsLpVxVM1U3FVWIyzd59uatiwjlpEs3uqOhjRMqD/CD2c5zY/DJpesglPTEu1wvqCBfPkrbdfF1OezOSfM+d9+fyLT6TLw93DFjKFLSMcGzVqInfecS82ZTpRWGUaHQ8kARLIYQIUVvYcQGFlj222WU5PWGG4D2tYFVCrriOOyqx9ZQo3cdIYQQxWl4d7aDGF7SNGpqyKPnzYeMmXL2WRTpMfvVlYsmD0qImhfW7zv/HGK/KdehRPt65qAdIafy1Aiu+AqIK4gqirXTtldXe3+fGYn5nqO/BonCsdC5DCPnqyIA5bt24nV6u/rCQKq6zQ47EkQAI5SYDCyh59Cit7bLPNcnrCCoV46eVnZfnyH/TQHob4TNqpZgaOHDVQihQ5TS8GWqBAAb0Lj33BQp3t298mrS68xGSXFSt+kenPTpEmTVrI7bd1DG13m3/tH2sEC41iViHWkjIPRd6/f58ehiyiHsjcv//w0Ha3+Y8cSZZhw/pJocKFpWePAaEHRyNg/+lpE2Xt2jUyYMAI/RigUCUy8YbCKhPQeAgJkIAnCFBY2XMDhZU9ttlmOSNhhZXXJ0wYpZ4rKNKgwTnqkTRnC0TM3C8/kz17dsutt94lzZr+Ne324KGDMk6tZbVv31656KLLBWs+4VmBc+d+quqUS63/1EsQ/G2S2/w47nm1VtUvas0qBMDjoc4HDx6Ur9WinklJ2+Q2VR6IN2dymx91mz17lmDGI54XmD9ffv2sQIjDJmqNrtvTWKPL+X2xvKewioUS85AACXiVANexsuMZCis7XLPVqhZW6TwrEIXZtGmjvP/BW7J69cq/Htys1pLCQ5DxDMHIBFH1uloBHfmPHz+mhxArVaoiHTrcrdfBymp+LFD6/gdvy6JFC9WzAQ9rc3je4XXX3ah7siLtu82P47HExEcf/1sLRHwurHrCWjRvpYcITS8Ztmc2UVhllhyPIwES8AIBCis7XqCwssPVs1aPHDkiO3ft0M8CLFyocIblhKjasSNJPdOvVOjZgOkd5DY/YsBgv5AqS5EiRdIzrfe5zY+D9u7do1eah3CLZ6KwiidN2iIBEshuAhRWdohTWNnhSqsBIEBhFQAns4ok4GMCFFZ2nEthZYcrrQaAAIVVAJzMKpKAjwlQWNlxLoWVHa60GgACFFYBcDKrSAI+JkBhZce5FFZ2uNJqAAhQWAXAyawiCfiUAJdbsOdYCit7bGnZ5wQorHzuYFaPBHxMgMLKnnMprOyxpWWfE6Cw8rmDWT0S8DEBCit7zqWwsseWln1OgMLK5w5m9UjAxwQorOw5l8LKHlta9jkBCiufO5jVIwEfE6CwsudcCit7bGnZ5wQorHzuYFaPBHxMgMLKnnMprOyxpWWfE6Cw8rmDWT0S8DkBLrdgx8EUVna40moACFBYBcDJrCIJ+JgAhZUd51JY2eFKqwEgQGEVACeziiTgYwIUVnacS2FlhyutBoAAhVUAnMwqkoCPCVBY2XEuhZUdrrQaAAIUVgFwMqtIAj4mQGFlx7kUVna40moACFBYBcDJrCIJ+JgAhZUd51JY2eFKqwEgQGEVACeziiTgUwJcbsGeYyms7LGlZZ8ToLDyuYNZPRLwMQEKK3vOpbCyx5aWfU6AwsrnDmb1SMDHBCis7DmXwsoeW1r2OQEKK587mNUjAR8ToLCy51wKK3tsadnnBCisfO5gVo8EfEyAwsqecyms7LGlZZ8ToLDyuYNZPRLwMQEKK3vOpbCyx5aWfU6AwsrnDmb1SMDnBLjcgh0HU1jZ4UqrASBAYRUAJ7OKJOBjAhRWdpxLYWWHK60GgACFVQCczCqSgI8JUFjZcS6FlR2utBoAAhRWAXAyq0gCPiZAYWXHuRRWdrjSagAIUFgFwMmsIgn4mACFlR3nUljZ4UqrASBAYRUAJ7OKJOBjAhRWdpxLYWWHK60GgACFVQCczCqSgE8JcLkFe46lsLLHlpZ9ToDCyucOZvVIwMcEKKzsOZfCyh5bWvY5AQornzuY1SMBHxOgsLLnXAore2xp2ecEKKx87mBWjwR8TIDCyp5zKazssaVlnxOgsPK5g1k9EvAxAQore86lsLLHlpZ9ToDCyucOZvVIwMcEKKzsOZfCyh5bWvY5AQornzuY1SMBnxPgcgt2HExhZYcrrQaAAIVVAJzMKpKAjwlQWNlxLoWVHa60GgACFFYBcDKrSAI+JkBhZce5FFZ2uNJqAAhQWAXAyawiCfiYAIWVHedSWNnhSqsBIEBhFQAns4ok4GMCFFZ2nEthZYcrrQaAAIVVAJzMKpKAjwlQWNlxLoWVHa60GgACFFYBcDKrSAI+JcDlFuw5lsLKHlta9jkBCiufO5jVIwEfE6CwsudcCit7bGnZ5wQorHzuYFaPBHxMgMLKnnMprOyxpWWfE6Cw8rmDWT0S8DEBCit7zqWwsseWln1OgMLK5w5m9UjAxwQorOw5l8LKHlta9jkBCiufO5jVIwEfE6CwsudcCit7bGnZ5wQorHzuYFaPBHxOgMst2HEwhZUdrrQaAAIUVgFwMqtIAj4mQGFlx7kUVna40moACFBYBcDJrCIJ+JgAhZUd51JY2eFKqwEgQGEVACeziiTgYwIUVnacS2FlhyutBoAAhVUAnMwqkoCPCVBY2XEuhZUdrrQaAAIUVgFwMqtIAj4mQGFlx7kUVna40moACFBYBcDJrCIJ+JQAl1uw51gKK3tsadnnBCisfO5gVo8EfEyAwsqecyms7LGlZZ8ToLDyuYNZPRLwMQEKK3vOpbCyx5aWfU6AwsrnDmb1SMDHBCis7DmXwsoeW1r2OQEKK587mNUjAR8ToLCy51wKK3tsadnnBCisfO5gVo8EfEyAwsqecyms7LGlZZ8ToLDyuYNZPRLwOQEut2DHwRRWdrjSagAIUFgFwMmsIgn4mACFlR3nUljZ4UqrASBAYRUAJ7OKJOBjAhRWdpxLYWWHK60GgACFVQCczCqSgI8JUFjZcS6FlR2utBoAAhRWAXAyq0gCPiZAYWXHuRRWdrjSagAIUFgFwMmsIgn4mACFlR3nUljZ4UqrHiGQtGO7bNywXk6cOCGVK1eVsmXLSa5cueJSOgqruGCkERIggRwgwOUW7EGnsLLHlpZzkEBycrK8PvMl+fHHpWGlqFfvLOl4131SqFDhsO2Z+UBhlRlqPIYESMALBCis7HmBwsoeW1rOQQIzZkyTn35eLi1aXCQXtrxYcufOI4u//1Y+//xjqV37DHn4oceyXDoKqywjpAESIIEcIkBhZQ88hZU9trScQwQw/Dd69GCpW6eedO78SFgpZs58WRYtXijdu/eXqlVOD9vn9gOFlVtizE8CJOAVAhRW9jxBYWWPLS3nEIG5cz+T2R/Okjs63CONGzcNK8WKlb/K9OmT5fLLWku7djeE7XP7gcLKLTHmJwES8AoBCit7nqCwsseWlnOIwKz3/iXz5n0pjz7SR6pVqxFWil27dsrwEf3lvIaNpWPH+8P2uf1AYeWWGPOTAAl4hQCFlT1PUFjZY0vLOUTg5Veek2XLlsiggaOkVKnSYaU4evSo9O7TVapXrymPdOsdts/tBwort8SYnwRIwEsEuNyCHW9QWNnhSqs5SOCZZ56Ulat+k6FDx0rxYsXDSnLy5Enp3uNBqVC+ovTpMyRsHz5ALLlJ85Y3dpOdeUmABEjAMwQWf561XnvPVMRjBaGw8phDWJysE5j2zCRZtWpFtgirrJeWFkiABEgg5whMmjg9577cp99MYeVTxwa5WrH0WFWsWFl69xqUJUymd4snpixh5MFRCLB9RQHDzXEhwPYVF4xpGqGwShMLNyYygdf+OUOWLFkkffsMlfLlK4RVJTn5sPTt96jUqXOGPPRg1tay4okpDC0/xJkA21ecgdJcGAG2rzAccf1AYRVXnDTmBQJz5rwvn3/xiXR5uLvUqlU3rEjbt2+V0WOGSKNGTeTOO+4N2+f2A09MbokxvxsCbF9uaDGvWwJsX26JxZ6fwip2VsyZIAQWLVogM994Rdq0uV6uvOKasFKjJws9Wq1bt5Or1V9WEk9MWaHHYzMiwPaVESHuzwoBtq+s0Ev/WAqr9PlwbwISOHIkWYYN6yeFCheWnj0GSMGChXQt8CDmp6dNlLVr18iAASOkdKkyWaodT0xZwseDMyDA9pUBIO7OEgG2ryzhS/dgCqt08XBnohKY+6VafX32LKlcuap+XmD+fPn1swJXrPhFmlzQXG6/vVOWq8YTU5YR0kA6BNi+0oHDXVkmwPaVZYRRDVBYRUXDHYlOYOHCb+Sjj/8t+/bt1VUpXLiItGjeSg8R5sqVK8vV44kpywhpIB0CbF/pwOGuLBNg+8oywqgGKKyiouEOvxDYu3ePHD9+XEqWLBXXKvHEFFecNBZBgO0rAgg/xpUA21dccYYZo7AKw8EPJBA7AZ6YYmfFnO4JsH25Z8YjYifA9hU7K7c5KazcEmN+EjhFgCcmNgWbBNi+bNKlbbYve22AwsoeW1r2OQGemHzu4ByuHttXDjvA51/P9mXPwRRW9tjSMgmQAAmQAAmQQMAIUFgFzOGsLgmQAAmQAAmQgD0CFFb22NIyCZAACZAACZBAwAhQWAXM4awuCZAACZAACZCAPQIUVvbY0jIJkAAJkAAJkEDACFBYBczhrC4JkAAJkAAJkIA9AhRW9tjSMgmQAAmQAAmQQMAIUFgFzOGsLgmQAAmQAAmQgD0CFFb22NIyCZAACZAACZBAwAhQWAXM4awuCZAACZAACZCAPQIUVvbY0jIJkAAJkAAJkEDACFBYBczhrC4JkAAJkAAJkIA9AhRW9tjSMgmQAAmQAAmQQMAIUFgFzOGsLgmQAAmQAAmQgD0CFFb22NIyCZAACZAACZBAwAhQWAXM4awuCZAACZAACZCAPQIUVvbY0jIJkAAJkAAJkEDACFBYBczhrC4JkAAJkAAJkIA9AhRW9tjSMgmQAAmQAAmQQMAIUFgFzOGsLgmQAAmQAAmQgD0CFFb22NIyCZAACZAACZBAwAhQWAXM4awuCZAACZAACZCAPQIUVvbY0jIJkAAJkAAJkEDACFBYBczhrG7iEUhK2i6bN2+UAwcPSNkyZaVq1eqSP3/+qBVJTk6WjZvWy/Zt26RMmTJSuXJVKViwUNT8+/fvk40b18vOXTulZImSOn/RosWi5o/cgWOPHTsmFStWTrdckccl4ud9+/bKmt9XyVn1z5F8+fJ5ugpu/eq23Rw5kiwblO/RzgoVKqT9X7ZsuZiZ+LndJFI7idlhjownTpzQ56StWzfLyZMi8HvVqtUkV65cjlzhb8EEPt+rXnGuqFSxkuTJkzc8k+OT2/Oe41A5fvyYbNiwXnLnzq3L5dyXHe8prLKDMr+DBDJBYM/ePfLee/+SZcuWhB1dvFgJufHG2+TssxuGbceHX3/9SV597QU5fPhwaF/+/AWkQ4e75dxzzgttwxuIoU8/myNffvkffSIyOyEYLr+stbRu3c5sivq6ctVv8swzT+r9PXsM0KIsamYf7HjzX6/Kt9/Ol1tvvUuaNW3pyRplxq9u2g0qvXjxt/LBv98RiDdnOu+8xnLzTR2U0Crs3Jzqvd/bTbzaCcRrrly5PSXi161bK2+/M1OLJKdjTz+9utx2W0epWKGSc7N+/9l/PpJPPpmtRJhSYadSmdJl5b77HpQKEfkzc94zNs3rxx//W/CdBQsWlDGjU85PZl92vFJYZQdlfgcJuCSAO8LJU8bJ+vXr5OKLr5AmFzTTd4bffvc/Wbjwf0oIHZfHHu0TJmSQd9KTjwt6m26++Q6ponqqcEf57qw3BXd/Dz/0mNSqVTdUkg8+eEf++9XnUv/MBnLFlddIsWLFZenS7+Wbb/4ru3fvkhvb3yYXXnhJKH/kmyNHjsi4ccNlx84kvSsIwur3tau1qLjyimukZMlSkUg88dmtX922m59/Xi4vzJgm5cqVl+uuvVEqVaoia9asknnffCl//vmHnHvu+XJ3p39EZRGEdhOPdnLs2FHp1bur/o3jt+WFhPPC2HHDtNhr2/Z6OeOM+rJz5w5ZMH+eLF32vZQuXUZ69RwoBQoUDBX3q6++kPc/eFtq1qwt7dreICVUr/iq1Svk3XffVD1WeWTwoFGhHvXMnPdCX3TqzaZNG2XipNH6HElhFUmHn0kgwATQI/D6zJe0sIHAcaZ/z35X9zI1b95KblECyqSZM1+WRYsXSrduvaRG9VpmsyTt2C6jRw/WAur++x/W23EyHDlqoO6S79G9v+4yNwf88suP8vwLT6vu/fLSv98wsznVK06WEGEQZLvUMGIQhFUqCB7bkBm/umk3qC7aDYZ1+vYZGiYuD6qh6sFD+ujez2FDx+p2kRYetpu0qKTe5kVhZXriIJwhoJ1p4qQx+kbwrjvvk/PPv0DvQg8V2suhQ4dk6JAxKlSgQOiQ776bL2+8+apcf92NcsklV+rtmTnvhQyqNxBmT04eK2iL+C0UKFCAPVZOQHzvXQLoLVmx4hfZvn2b5FOxPpXUeHn16jXDCnzgwAF197pWSpYqLRXKVwzbh0aP7mTc8Ztu4IOHDsq6P35XMUHl9Hg9xuL/VD0wedUdTc2adfSdEIzgh4p4oz9UXoyfV69RK7X9ONpyFhzl/vXXn+XI0SNSWd2lo+s7Mv322y/6x1xDlWvDhj8Fd65169QL1TMyf7TP77z7hvzvf19J1649pWaN2mHZcEc2/okRUrt2XdUL1T20r3efrvpiNnDAyNA282bKlPHyx7rf5fExk3UcFO4uX3nlebnmmuvkqivbmGz6FSenIUP76JPT+HFPhYkukxH+Q4/a5ZdfrXspVq78NduFVSzt8JBqC2gr5cpXkFIlS2uf/Ln+D32Ch/gso2LWnMnkL1WqjI5PQ0/M5s2b5IImzaWwGt7atm2L7NiRpOM2TjutqD4UPT4YEqtX7yw9vLpOcd64cYMUK15c39HjuLTSXjXUi/aB16pVqun2tP/Aftmk2n6VKqfrnse0jktvW2b86qbdoJ6DBvfSbfrBBx9NVZQXX5ouP/64VLdLtM/I5IV2E1mmyM9oyzi31K59Rtiuw4cPydq1a3QPEm4mnAk9dQeU7+rWPVP3wmSlnWAod5UaYkf7nvHiM/rch5ur3OpceIayH5nQHn9b8bMUKlhYtyG3bTrSXnqfx44dpm/Uxj4+JdV54et5c1XowltytQohMGEE4IJe9KZNW8htt3YMM42YvoGDemiejz7SR+/LzHnPaRRhDbjx7PxAN3nu+af0uY5DgU5CfO9JAriIvPLq8/ri4iwgTqK4iylS5DS92cRQYCgpsscFF6unnp4gzh4XXGCmTn1CWra4WA4eOiA//LDYaV5u+Nst+sf54ovTBbZNwgmwjRIHuMCbFE9bsIkT3Gv/nKEvGBAdJjU46xy5XcUuOS+cvXp30eLwHBXP9JmKX0K64YZb5KJWl5nDYnrFyRIn8goVKqYK8MTFCXdluMvD3R4SRN+AgT30xf2Bf3RN9R24M8QdYr++Q9UQTgUtBPbs2a3FbeHCRcLyo479B3SXciogtbvqzYpMCAydMHG0FhG9ew3SJ38IyuzssYq1HRpWF110me5Vw0XfJATaYmjissuuMpu04AdbXAh279olK9RFFqlXz0FqyKuymGG2f/y9i5yphlCRnn1uiqD+jz3aV157bYa+8Ogd6h8uwPAHhsucadnyH2Sm6pHEsJhJENB169aTTz79UDp1+rs0PLeR2RXzK4SPG7+6bTdHjx7V4hJtJq2h0GefmyoQJiNHPJEqzsoL7SYWkNOemSSrV6+UkSMnhP22caODC/8lamj++utvCjM1eEhvLaiGDB6jt2elnSDGaKi6sYlMmIAyZvSk0GYMy6FnedOmDaFtaNNXqhsliBsTSG5+A9HadOjgGN7gpi537lxp3ih+MfdT+fDD9wS94mfVP1tbW67a+UsvPyvt2t2g4zYjv2LkyIH6RnX4sHF6l9vzntMeeuYRmoCetDs63KOGUbtI3rx52WPlhMT33iOAkyq6dXHyvkkFqNZXP57daggIY+g/LF0cdlHPrLBCrRFkfeGFl0pxdce/XF0Iv/jiUy0ycCeGE/rFF12u7+gRcIsfM4YlevYYqC98ON4Iq3jYgo033nhFD7GhdwcByydUr9m8r+fq70aXN7q+TcKPGcIEJ0GcyKqdXkPfkUXeRZr8mXk1gZkPPfiY1KmTcle9ZcsmFfswXC64oLl0uL1TKrOzP5wlc+d+pu/kEBeRXjK+u+qqtnLN1demyvqpuvDj4o+YLdzVP6/uDH9RvsguYeWmHZqLCiqBHqVLL71SCcby8rua2YcYD/SU3n33A6HAfpMfgh35zm/URPeIgjN8mt4FEzM1WykBfV7DRnrywDdqmBQ9SDgWvjIJvbEQpvny5Zf2N9yqxRQuKF99/YX89NMynS2zwsp8R1qvafk1nu0GNwJDhvZVv82q0rVLz1RFyOl2k6pAUTb897//UYH578q993QOmyAy/dkpuqcecUTOXmH0To15fKi0UEPziG1Eyko7Qa88xDF6rkaNHqRFDMQ5hFLx4iW0/eTkwzJl6ngVC7lbTxZA2967d7e89/5bWuQjRAA3rkgZtWmdKQ7/cGOMUYZRSpCaWcv4DSDG83Z1Tmqizk2RCb1ZuEkaN3aqFkGR+52f0zrvmf1gNk1NosFoBm4ecYPfp2833avGHitDia+eJLD2jzWCISXMRsNJxyRc6B4fO1R1hR8QxFZgXNucxN32WGHK7iMqRsg5DRczUObP/1pvGzhghA5+NN89Z8778vkXn4TdERlhFQ9bCOZGD12DBufKffc+aL5Wv+Kkhwtin95DpLwaakIywuohNUziDBTXO+PwD8OLT04epwRbdXn44e6h7nhT5+bNLpRbbrkz1Td9rGbkoActows2ZhM+MWGkFgYIQjUncmMQF+InJoyWxo2bhLr2EciMgObsElZu2qG5qKAtdFPDqnnz5jNV0b0ST0+bGBYcbPIjwLb7Y/1SDceld8GMHFaF0Bg4qJf6vpP6wgGxhmSGy5yxKNiOntHpz07W5crIT8jvJkXza7zaDcry8ivPCXoo0JuHC70zeaHdOMuT3vutW7fo81nLlhfLTTferrOm+LKn/p2j1wY9tVgyAAnnJpyj7rvvIUEvNlI82kl6MVbvvKNCBeZ/JX/72836RlN/qfqHXqzhI/rr3+2ggaP0+SGjNm2OzcqrEVAYOWjX9m8hU5iZB0F01533qrirJqHt5s3Up55QNzmrZcTw8WKG1s0+52u0857Js2DhN/LWW//UPVWNGzfVm/v2e1SJUWGPlYHEV28SMF3UGN7AXUF6ayNlVlg1U8Lg1ghhYIKp0ZOF3gVnWq1mlzw9bVLYGL65WMTDFu62cNLAHWPkxQLd3ugxQ+wAeqeQIKwgRpx3tNiOkzVis5ypvJpV5QzmdO5L6z1O7hOUqDl0+KDuocPF3yScnHCSyqqwQtzVsuVL5O+qO98MdZnvwF0h4qogJvupoHYzBGqEQnYJKzft0FxU4J/IGA/U64kJo/S0cdxlozc0o/zpXTAxDOT0Cew/9fRENWNupTj34U4afsdNiBFbyIv00ccfyH/+83FIAMej3cBuNL/Gq92YCyuGVa9t1x5fGUpeaTehAsXwZsTIAboHpV/flMkbCE3AMiaIBUJPEWKITGwibrzQ05jSU1NAW49HO0lPWKF3eoca+hqq2pD5HZpqYSgb7RjnIPSuRWvT8AvWIXOm3EqJYN07NwmiB+cFxAl26dIjrE3jZg43dVkRVumd91BOnA8eVz2GuNns3PmRUNERznDy5AkKqxARvvEsAdNDBFGFocCz6jdQr+cokfXX9FoUPp7CygiltC6OJjjygsbN9FpN+G6TPy1hZfbFagszXXDiwJCfiVnAdyDh7hCxGDjBorcCKZqwMhdwnenUP5ykq1Wr4dwU9T3iU6Y/O1VfpHFnbGIYzAGmXs0z6LG6RwlTxH+lleZ89IF8/vnHergM0+gjE4aq3n//bel41/2C9YpMQgwFeiqyS1jhe2Nth9EuKqbs/3z9Rfn+++9CZc8ov9sLphkmHThQXeRUQDyGrRGPg8kN3bqiNys8RQqrrLYbWE/Pr/FoNxiSR68lJnNgCDBSLHqp3YTTjv7JBFEbQfzqqy/IZtVb26f3YDXkNEkOq1luJv4Q/sQEHudFPavtBCWLJqwwDNiv/2N6uKtevdTD+n/+uU7HwWFyASbORGvT6MXs1z98AgJikjBhJdaE2cCTVQ/6UbU0BH7/kXF3sfZYmRubyO/N6LyH/AjwR1xf716DQ5OcsB0xpydOHKewAgwm7xNAI/5+ySI1/LNMD/9h2K5hw/P1WL9Zv8QvwgrdyUdVTxNmlEVLiMMxsUjRhBVmE+HOy5kwkzKjhRSRH3eWuFvGsOS117aXyy79K9ja2Nu+fauMHjNE+aGRdOr4d7M59GpO9LjwYT2ZyGR6HDCUcY8a5o28OGKtKgSGVq9WUy/q5zz+dbXMA4QVlnnAbEkMt0Ue78wfr/extMNoFxVTBnMBxUURM64yym84phW8bi7CxjZeI4WV8VNaQ8vIHymsstJuYC8jv5ryZLbd4MYGPcbF1Npp8H/kiv1ebDfgklGCWMSsMsQr4qZq4KCeKn7uUjVR5voQU/j7sBI5mCmHyTWYIGFSVtsJ7EQTVrjRQ4wezrVFT81MNd/rfG3f/lbd6xytTSMWFLO7nQmLkaYl1px5zHuEfkyZOk4ta7BTx27WqlXH7Aq9LlgwT956+3UVk3u7npgU2nHqDeqB4Psnxj+d6sY1lvOeCdVAsD7iJ51p+IgBOk5t+LCxerOb0QGnncy85wKhmaHGYzQB/DB/++1nWfjt//SMOfS+mGmzfhFWKdOLk2Ts45NjEgvRhFVWmgymMGMqc1rDLMYuTsK9+3RTcV11wpZgMPsxq3GJEsMD+o9ItcQAVnbHcAaWtej8QNewOCRzPE6OOEnGkiKDfmM5Jit50muH0S4q5vvMMGafPkN0kHpG+bN6wUQ8IpY3cP5WTFnwGimsnPvcvo/Fr1lpNxBlk1XMJRZ5RO8bhp0ik5fbTWRZnZ/hJwwlNVQzzBo1aqpnfqKHqqpaBgOB5cOG99MTD9CLDXHev99wvUyMsZHVdgI70YSVWfICNwLOXjLz3ZGvGbXpyPyxfMZsVvTcIfAcv/ezTsWWRR4L4Yagf+cSDM48WNYFDIcOedy5Wb+P5byHm0m0w1jS6FETY7qRjcVWRnkorDIixP0hAhj2QiOur35ExR3ruODOAsHr27ZtDY3r4weHYTTE6eDu3pnWpLPcQjyG78zwRjxsvayGuTA1PtZhu3gLKzOFGbMR8RiV9BLiQjB9fviw8akegYETELrtcXJxPuMO8T848ZVXa411ebhHqiFd830Q0Ij3SSthUVLMdMPyDyVUfNlZDc4RPK7CVnLTDtO7qECQIdAX60iZ9b3Sy4/6xOOCOXRYX8FwDi4mpofXsDLDdlkNXo/Vr/jezLQbDGkilgcLP3ZVcTUmkNvUw7x6qd2YMsX6ih4rtGv0LiLOEz1UJqHu8B3im/BcTggrZ4pHO4kmrPA9WP9JnXZ1mcwMPOf3O99n1KadeWN5j9/Ni2r4DTOBMdsPYRjREhbpRPvC+l4POuKfkN8IVNzQdVETcZwp1vMegtaPqPWw0kqI7cKEEBNMj8kIGOrMjkRhlR2UffIdZvYLZl1gnRCT8EMbP36EbFGPTzHDIegmxo8fP3pczM0sP+TFmDhOVGmtYxUPMRRPYYXhpmemT9YxMQ92fjRMlKC+eJRDWzULxpzc4imsFi1aIDPVUg+IicLwXkbDa4iPwoW5vVpMsJXjUTTmrrFJkxZyu3qWl0mYmjxFTZEuWrSo7nFIb1aOOSatV8SfYLmN7IqxctMOzUUFsR+PdOsdNstxvuqBe1v1xDmHwUz+tGLwUPd4XDCxVAWWHnDG5sG2iVfZo6bNZ0VYufWr23aD2BysQ4ebLPSYOFf5Rz1iTdndbmItl8k3T01amaUmr+C33VT9dvC7Mmnul5/JR+q3VkBNQmisHjeFoUBnikc7wQ0r4oTw/ZE9OqZnM601tTAsv3PXDr3eFsqUUZt2ljuW92b19cgZidGOna7OnxjBcC6Jg7wmThLPMXWKM7fnvWjfi9g3hHFwuYVohLjdEwRSxtTHp/RaIXBd9VwdV2ut/KxEEu5MI3unZqiA1p/UNHwsSIkLFVbaxUUecRk4aSSCsAJ4rGP1nRI5WCUea9UULVZM12HBgm/0LDBcXEwPXryEFcTh02pGWe7ceVRM1ZWSJ8qdVi0VL2WWdcCaTIiDQm/CRWqtL8Rw4VmBc9XMRZFcehkL07OAnq1x40aoGTW79dpcWCE/rQRB4jzppZUnuy+QbtqhuahA2JdUsyibqHao17FSfOfN+1ILZfRGGi4mv01h5WQPUVdHBRjjKQZLlTjdv3+/HgLKrLBy2kYvZyx+ddNu4H8sAorfO9bnilyd3Nk+8DzFyAkfzv3Z3W6c3x3Le8x+xbp9SCYQ3ByHxShHjRqkP2KV78i14eIhrGDcMEJvC579iRtPJAxVTpg4SvciYxIRFsXMpbavUqMKi1UP8rnnnC93qiUOMEybUZvWBmP8Z3qSMBEDv6VoqbEaPi116pyCcxke1I4JT5eqXu1SpUurleVX6GUq8LxJLL5repIyc96LVgYKq2hkuN1zBHC3+s67M/WJFRc4JAwtNW/WStq0uS5saAPTYN9Qgc1m9WqcZBEDdGHLS/SaN4kirCAC5y/4Wq0D9ZEeNkKdsQAdLixYENA53TlewsoEHeO70kuRi3hCVCGYHMNlmFGDXq5KKqAcd4XOp86bhSHTs419CHRPa7FH53Hm5J9dPVb47ljbobmooLcOK6d/9ukcvSgobOCkfucd9+rH0+AzkslvU1jhe/Db+KeKe8OwONoX1n7DwrcYusDFK61nseG4jFJm/Rpru8H3I5Abj2/JKE2c8ExCCyvUb8zjQ2T/vn0yQq0kH9ljjMdKJSUl6WUWjDAwTOIlrNAeZ733L30jh/MnmJp05EiyzFZLvkBI4feABMGDGbtt2lwfYp9Rmzb2YnnFWmWI3csoORcvRl6U4U319IetajFVtHdcM7B8DXrQnRN4MnveS6s8FFZpUeE2zxPA0MUJtU5IyRKlUp10nIXHbLjdKuATP3pnfI8zT6K8R+Aoet7SCtT1Uh0gqnDHXUL5xgxTeql88SxLeu0wrYsK4j7AJLNDn/EsO2Kt9u7dqycU4MJphlnweJy0nkUZz+9Oy1aQ2k1a9ffqNvyW0eNTpEj446dQXggV/Aa80qbTYwgBiJhGPIkiUqimd1yi7WOMVaJ5jOUlARKImUBawirmgy1lxIUQMSeRD9TFTCtMAsGFZ9TIiboXy1IRaJYESMAiAQori3BpmgRIIGcJeFFYmbV3EK+HmBnEICYlbZPZs2fpYfPW6hmNV6fxjMacJclvJwESiJUAhVWspJiPBEgg4Qh4UVgB4tfqId7/nv2ujqkyUDE0cpF6iHO7dn8LzaI1+/hKAiSQOAQorBLHVywpCZCASwKIicPSHmXKlpOaNVKvOO/SXFyzI/gYjx/BytPFihfXQfSIQ2QiARJIbAIUVontP5aeBEiABEiABEjAQwQorDzkDBaFBEiABEiABEggsQlQWCW2/1h6EiABEiABEiABDxGgsPKQM1gUEiABEiABEiCBxCZAYZXY/mPpSYAESIAESIAEPESAwspDzmBRSIAESIAESIAEEpsAhVVi+4+lJwESIAESIAES8BABCisPOYNFIQESIAESIAESSGwCFFaJ7T+WngRIgARIgARIwEMEKKw85AwWhQRIgARIgARIILEJUFgltv9YehIgARIgARIgAQ8RoLDykDNYFBIgARIgARIggcQmQGGV2P5j6UmABEiABEiABDxEgMLKQ85gUUiABEiABEiABBKbAIVVYvuPpScBEiABEiABEvAQAQorDzmDRSEBEiABEiABEkhsAhRWie0/lp4ESIAESIAESMBDBCisPOQMFoUESIAESIAESCCxCVBYJbb/WHoSIAESIAESIAEPEaCw8pAzWBQSIAESIAESIIHEJkBhldj+Y+lJgARIgARIgAQ8RIDCykPOYFFIgARIgARIgAQSmwCFVWL7j6UnARIgARIgARLwEAEKKw85g0UhARIgARIgARJIbAIUVontP5aeBEiABEiABEjAQwQorDzkDBaFBEiABEiABEggsQlQWCW2/1h6EiABEiABEiABDxGgsPKQM1gUEiABEiABEiCBxCZAYZXY/mPpSYAESIAESIAEPESAwspDzmBRSIAESIAESIAEEpsAhVVi+4+lJwESIAESIAES8BABCisPOYNFIQESIAESIAESSGwCFFaJ7T+WngRIgARIgARIwEMEKKw85AwWhQRIgARIgARIILEJUFgltv9YehIgARIgARIgAQ8RoLDykDNYFBIgARIgARIggcQmQGGV2P5j6UmABEiABEiABDxEgMLKQ85gUUiABEiABEiABBKbAIVVYvuPpScBEiABEiABEvAQAQorDzmDRSEBEiABEiABEkhsAhRWie0/lp4ESIAESIAESMBDBCisPOQMFoUESIAESIAESCCxCVBYJbb/WHoSIAESIAESIAEPEfg/jad0uJ6WU2UAAAAASUVORK5CYII=
4	I46	Fertility index		شاخص حاصلخیزی		2025-04-21 10:13:23.058061+00	data:image/png;base64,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IALr1v1Oixf/nRb/39/V90d3cccddwokHN9+u4Juve1GWr/+D53dEQtxuHb0eGrQoKHj+oMP3cdtveG4phPynR0yeAQddNCh+lKkYxAOn+nZsmUzXT7oAior26R+zPv2PYV23aUbq7JW07OLnrQemAk3TaKddtrFpwZcAgKZRWDLli301NOP00cfvc8/cD9bldevX8xvOn+hU045g/bZez/rerwPy5Z/Ta/x29KKb5bRypU/qqz169enHXboSrt134NOPvm0wDctyfzpp5/wW9o99Ntvv1rNlJSU0qWXDOE3tcOsa/gABGojAh9//BFNufNW35fReIRj4s3jSLTmEg7Y/yD1XREZ88bfX6Vly5aq62eeMUB9/1SC/yxZ8gXdeNMYlZQXjFNOOZ3atW1PS79eQs8997Tqg2hI7r9/Nsl3MOoBhMNnhl5//WWa/ciD6s4Zpw+gfv1Os3LJD/TIq4eo9AEHHEQjho+27uEDEMgGAp/87z/04IP3OgS8XzsHHngwXcJCX36AgsI77/6f0txt3bo1KAvJj+Y1o66npk2befIsYVXwTTdd5/tjK5kvOP9S6t37eE85XAACtQWBt99+Uy2LyHiaMAmQ752QBglBhENsAEddM1Tl2W23Pen6sRPUZ/lTUVFOw4Zfrr7fzZu3oOn3zbK0hXfdPUkt1Ui+m2683bF8YpdTsrSSD8v8IBwyk65wx5RbSFishAfuf4RatGjpyDHmuqvom2+WK0Y559EnHPeQAAKZRODb776h66+/miorK5OqVlSrQ6+82jevrAE/Omem7z33Rfnhm3T73dSsWXPrlpAU+dFctcrQirRq1Zr22+9A+vLLz+k77qeEkpISumvqA9SyZSurnHx4771/UJMmTWiPPXo4riMBBPINgXfffVvJh0MPPYL23HNv2swa8YsuOlsNI4hwvPzyCzR33iyV58orR9LBBzk1gfPmz6a//e15df/WW+6kLl12VJ8vuPBM1rSXsWFpW5p2j/ESrG7wn40bN9All55LYoDao8e+NPqacfpWZGMQDp+puXbMCJL1toYNG9LsWY97ctx7353qB1RuPDhjjuNH2ZMZF4BAmgjI0p48iz/9tMqqocde+6jlE1lG+fPP9Wp5Y/5jj6ofH53pqhHX0v7799RJFYuB2qDBF9CGDX9a1y+88DLam3+ohFSsXv0TLVw4jz7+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
6	I10	Sales effectiveness coefficient	The sales effectiveness coefficient is a metric used to measure the overall effectiveness of a sales team in generating revenue.\r\nThis metric provides insights into the efficiency and profitability of the sales team. A high sales effectiveness coefficient indicates that the sales team is generating significant revenue relative to their cost, demonstrating strong sales performance. On the other hand, a low coefficient may indicate that the sales team is not generating enough revenue to justify their cost, highlighting areas for improvement in the sales process.\r\nMeasuring the sales effectiveness coefficient allows businesses to evaluate the return on investment (ROI) of their sales team and make data-driven decisions to optimize sales performance. By improving sales effectiveness, businesses can increase revenue and profitability, while also reducing costs and improving overall efficiency	ضریبِ اثربخشیِ فروش	ضریبِ اثربخشیِ فروش، معیاری است که برای اندازه گیریِ اثربخشیِ کلیِ یک تیم فروش در تولیدِ درآمد استفاده می شود. این معیار، تصویری جامع در خصوص کارایی و سودآوریِ تیم فروشِ سازمان را ارائه می دهد. ضریبِ اثربخشیِ فروشِ بالا، نشان می دهد که تیم فروش، درآمد قابل توجهی نسبت به هزینه های خود ایجاد کرده و عملکردِ فروش قوی را نشان می دهد. در صورتی که ضریب اثربخشیِ فروشِ پایین،  ممکن است نشان دهنده این باشد که تیمِ فروش شما، درآمد کافی برای توجیه هزینه های خود ایجاد نمی کند و این شاخص می تواند زمینه هایی را برای بهبود در فرآیند فروش سازمانتان را برجسته کند. امدازه گیری ضریب اقربخشی فروش به کسب و کارها این امکان را می دهد تا بازگشتِ سرمایه  (ROI) تیم فروش خود را ارزیابی کنند و تصمیم های مبتنی بر داده ها را برای بهینه سازی عملکرد فروش اتخاذ نمایند. با بهبود اثربخشی فروش، کب و کارها می توانند درآمد و سودآوری خود را افزایش دهند و در عین حال، هزینه ها را کاهش داده و کارایی کلی سیستم فروش را بهبود بخشند	2025-04-21 12:32:28.514332+00	data:image/png;base64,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IALr1v1Oixf/nRb/39/V90d3cccddwokHN9+u4Juve1GWr/+D53dEQtxuHb0eGrQoKHj+oMP3cdtveG4phPynR0yeAQddNCh+lKkYxAOn+nZsmUzXT7oAior26R+zPv2PYV23aUbq7JW07OLnrQemAk3TaKddtrFpwZcAgKZRWDLli301NOP00cfvc8/cD9bldevX8xvOn+hU045g/bZez/rerwPy5Z/Ta/x29KKb5bRypU/qqz169enHXboSrt134NOPvm0wDctyfzpp5/wW9o99Ntvv1rNlJSU0qWXDOE3tcOsa/gABGojAh9//BFNufNW35fReIRj4s3jSLTmEg7Y/yD1XREZ88bfX6Vly5aq62eeMUB9/1SC/yxZ8gXdeNMYlZQXjFNOOZ3atW1PS79eQs8997Tqg2hI7r9/Nsl3MOoBhMNnhl5//WWa/ciD6s4Zpw+gfv1Os3LJD/TIq4eo9AEHHEQjho+27uEDEMgGAp/87z/04IP3OgS8XzsHHngwXcJCX36AgsI77/6f0txt3bo1KAvJj+Y1o66npk2befIsYVXwTTdd5/tjK5kvOP9S6t37eE85XAACtQWBt99+Uy2LyHiaMAmQ752QBglBhENsAEddM1Tl2W23Pen6sRPUZ/lTUVFOw4Zfrr7fzZu3oOn3zbK0hXfdPUkt1Ui+m2683bF8YpdTsrSSD8v8IBwyk65wx5RbSFishAfuf4RatGjpyDHmuqvom2+WK0Y559EnHPeQAAKZRODb776h66+/miorK5OqVlSrQ6+82jevrAE/Omem7z33Rfnhm3T73dSsWXPrlpAU+dFctcrQirRq1Zr22+9A+vLLz+k77qeEkpISumvqA9SyZSurnHx4771/UJMmTWiPPXo4riMBBPINgXfffVvJh0MPPYL23HNv2swa8YsuOlsNI4hwvPzyCzR33iyV58orR9LBBzk1gfPmz6a//e15df/WW+6kLl12VJ8vuPBM1rSXsWFpW5p2j/ESrG7wn40bN9All55LYoDao8e+NPqacfpWZGMQDp+puXbMCJL1toYNG9LsWY97ctx7353qB1RuPDhjjuNH2ZMZF4BAmgjI0p48iz/9tMqqocde+6jlE1lG+fPP9Wp5Y/5jj6ofH53pqhHX0v7799RJFYuB2qDBF9CGDX9a1y+88DLam3+ohFSsXv0TLVw4jz7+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
5	I33	Achievement to Goals		میزان دستیابی به اهداف		2025-04-21 10:17:42.463151+00	data:image/png;base64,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
3	I44	Customer conversion rate	The Customer Conversion Rate is a key performance indicator in marketing and sales that represents the percentage of individuals who, out of the total target audience or potential customers, are converted into actual customers. This metric plays a crucial role in evaluating the effectiveness of marketing campaigns and sales strategies. It is utilized in digital marketing (such as online advertisements, email marketing, and landing pages) as well as in traditional sales (such as physical stores or telemarketing). A higher conversion rate indicates better performance in attracting and persuading the audience to make a purchase, directly impacting the revenue and growth of the business.	نرخ تبدیل مشتریان	شاخص نرخ تبدیل مشتری یکی از شاخص‌های کلیدی عملکرد در بازاریابی و فروش است که نشان‌دهنده درصد افرادی است که از میان تمام مخاطبان هدف یا مشتریان بالقوه، به مشتریان واقعی تبدیل شده‌اند. این شاخص نقش مهمی در ارزیابی اثربخشی کمپین‌های بازاریابی و استراتژی‌های فروش دارد. این شاخص در بازاریابی دیجیتال (مانند تبلیغات آنلاین، کمپین‌های ایمیلی و صفحات فرود) و فروش سنتی (مانند فروشگاه‌های فیزیکی یا تماس‌های تلفنی) به کار می‌رود. نرخ تبدیل بالاتر به معنی عملکرد بهتر در جذب و ترغیب مخاطبان به خرید است و به‌طور مستقیم بر درآمد و رشد کسب‌وکار تأثیر می‌گذارد	2025-03-04 12:06:40.262361+00	data:image/png;base64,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
7	I20	lost cost of lost customers	The "lost cost of lost customers" refers to the financial impact or revenue loss resulting from customers who have ceased doing business with a company. When customers discontinue their relationship with a business, whether by not making repeat purchases, canceling subscriptions, or switching to a competitor, it leads to a direct loss of revenue and potential future earnings.Understanding the lost cost of lost customers is crucial for businesses to recognize the significance of customer retention and the financial impact of customer churn. By quantifying this loss, companies can develop strategies to improve customer retention, enhance the customer experience, and implement targeted marketing efforts to win back lost customers or prevent further customer attrition.	هزینه سوخت شده مشتریانِ از دست رفته	این شاخص، به تاثیرِ مالی یا از دست دادنِ درآمدِ ناشی از مشتریانی که فعالیت های تجاری خود را با یک کسب و کار متوقف کرده اند، اشاره دارد. هنگامی که مشتریان رابطه خود را با یک کسب و کار قطع می کنند، خواه با انجام ندادن خریدهای مکرر، لغو اشتراک و یا خرید از سایر رقبا؛ منجر به از دست رفتنِ مستقیمِ درآمدِ یک کسب و کار و درآمدهای بالقوه آن در آینده می شود. درک هزینه سوخت شده مشتریانِ از دست رفته، برای کسب و کارها به منظور تشخیص اهمیت حفظ مشتری و تاثیر مالی ریزش مشتری بسیار الزامی است. با تعیین کمیتِ این ضرر، سازمان ها می توانند استراتژی هایی را به منظور بهبود حفظِ مشتری، بهبود تجربه مشتری و اجرای تلاش های بازاریابی هدفمند در خصوص بازگرداندنِ مشتریانِ از دست رفته و یا جلوگیری از فرسایش بیشترِ مشتریان فعلی را ایجاد کند	2025-04-21 12:33:48.145075+00	data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAfwAAAHaCAYAAADlp/s4AAAKq2lDQ1BJQ0MgUHJvZmlsZQAASImVlwdUU+kSgP97bzoJLSEUKaE3QToBpITQQpcOohKSAKGEGAgqdkRcwbWgIgKKogsiCq5KkcWGKLZFsYB9QRYVZV0s2FB5FziE3X3nvXfenDOZL3Pnn5n/P/c/Zy4AFEWuWJwOKwKQIcqWhPl6MmJi4xj4IYAAFUBBf6lcXpaYFRoaCFCZtn+XDz0AmrC3LSZy/fvz/ypKfEEWDwAoFOVEfhYvA+WTqL7kiSXZACD7UL/+kmzxBHegTJOgDaJ8b4KTp3h4ghMnGQMmYyLC2CjTACCQuVxJMgBkBupn5PCS0TxkD5StRHyhCGUxym4ZGZl8lI+hbILGoD7yRH5m4l/yJP8tZ6IsJ5ebLOOpvUwKwUuYJU7nLvs/j+N/S0a6dLqGEarkFIlfGGqV0TO7l5YZIGNRYnDINAv5k/GTnCL1i5xmXhY7bpr5XK8A2dr04MBpThL6cGR5sjkR0yzI8g6fZklmmKxWkoTNmmauZKauNC1S5k8RcGT5c1Mioqc5RxgVPM1ZaeEBMzFsmV8iDZP1LxD5es7U9ZHtPSPrL/sVcmRrs1Mi/GR75870LxCxZnJmxch64wu8vGdiImXx4mxPWS1xeqgsXpDuK/Nn5YTL1majL+TM2lDZGaZy/UOnGbBBJkhHVQIYIBD95wVAtmBp9sRG2JniZRJhcko2g4XeMAGDI+JZzmbYWNnYAzBxX6deh3f0yXsI0a/O+PLeA+DKHx8fb5vxBRoAcHI9AKRnMz7jMwDIqwJwuYgnleRM+SbvEhaQgAKgAXWgDfSBCbAANsABuAAP4A38QQiIALFgIeCBFJCBdr4ErABrQQEoAlvBTlAGKsEBcAgcBcdBM2gD58ElcA3cBHfBQ9AHBsErMAI+gDEIgvAQBaJC6pAOZAiZQzYQE3KDvKFAKAyKhRKgZEgESaEV0DqoCCqGyqD9UC30M3QKOg9dgbqh+1A/NAS9hb7ACEyGabAWbATPgZkwCw6AI+AFcDK8GM6F8+HNcClcBR+Bm+Dz8DX4LtwHv4JHEYDIIXREF7FAmAgbCUHikCREgqxCCpESpAqpR1qRTuQ20ocMI58xOAwVw8BYYFwwfphIDA+zGLMKswlThjmEacJ0YG5j+jEjmO9YClYTa451xnKwMdhk7BJsAbYEW41txF7E3sUOYj/gcDg6zhjniPPDxeJScctxm3B7cA24c7hu3ABuFI/Hq+PN8a74EDwXn40vwO/GH8Gfxd/CD+I/EeQIOgQbgg8hjiAi5BFKCIcJZwi3CM8JY0RFoiHRmRhC5BOXEbcQDxJbiTeIg8QxkhLJmORKiiClktaSSkn1pIukR6R3cnJyenJOcvPkhHJr5ErljsldluuX+0xWJpuR2eR4spS8mVxDPke+T35HoVCMKB6UOEo2ZTOllnKB8oTySZ4qbynPkefLr5Yvl2+SvyX/WoGoYKjAUliokKtQonBC4YbCsCJR0UiRrchVXKVYrnhKsVdxVImqZK0UopShtEnpsNIVpRfKeGUjZW9lvnK+8gHlC8oDVISqT2VTedR11IPUi9RBGo5mTOPQUmlFtKO0LtqIirKKnUqUylKVcpXTKn10hG5E59DT6Vvox+k99C+qWqosVYHqRtV61VuqH9VmqXmoCdQK1RrU7qp9UWeoe6unqW9Tb1Z/rIHRMNOYp7FEY6/GRY3hWbRZLrN4swpnHZ/1QBPWNNMM01yueUDzuuaolraWr5ZYa7fWBa1hbbq2h3aq9g7tM9pDOlQdNx2hzg6dszovGSoMFiOdUcroYIzoaur66Up19+t26Y7pGetF6uXpNeg91ifpM/WT9Hfot+uPGOgYBBmsMKgzeGBINGQaphjuMuw0/GhkbBRttMGo2eiFsZoxxzjXuM74kQnFxN1ksUmVyR1TnCnTNM10j+lNM9jM3izFrNzshjls7mAuNN9j3j0bO9tptmh21exeC7IFyyLHos6i35JuGWiZZ9ls+XqOwZy4OdvmdM75bmVvlW510OqhtbK1v3Wedav1WxszG55Nuc0dW4qtj+1q2xbbN3bmdgK7vXb37Kn2QfYb7Nvtvzk4Okgc6h2GHA0cExwrHHuZNGYocxPzshPWydNptVOb02dnB+ds5+POf7pYuKS5HHZ5Mdd4rmDuwbkDrnquXNf9rn1uDLcEt31ufe667lz3KvenHvoefI9qj+csU1Yq6wjrtaeVp8Sz0fMj25m9kn3OC/Hy9Sr06vJW9o70LvN+4qPnk+xT5zPia++73PecH9YvwG+bXy9Hi8Pj1HJG/B39V/p3BJADwgPKAp4GmgVKAluD4CD/oO1Bj4INg0XBzSEghBOyPeRxqHHo4tBf5uHmhc4rn/cszDpsRVhnODV8Ufjh8A8RnhFbIh5GmkRKI9ujFKLio2qjPkZ7RRdH98XMiVkZcy1WI1YY2xKHj4uKq44bne89f+f8wXj7+IL4ngXGC5YuuLJQY2H6wtOLFBZxF51IwCZEJxxO+MoN4VZxRxM5iRWJIzw2bxfvFd+Dv4M/JHAVFAueJ7kmFSe9SHZN3p48lOKeUpIyLGQLy4RvUv1SK1M/poWk1aSNp0enN2QQMhIyTomURWmijkztzKWZ3WJzcYG4b7Hz4p2LRyQBkuosKGtBVks2DR2MrktNpOul/TluOeU5n5ZELTmxVGmpaOn1ZWbLNi57nuuT+9NyzHLe8vYVuivWruhfyVq5fxW0KnFV+2r91fmrB9f4rjm0lrQ2be2veVZ5xXnv10Wva83Xyl+TP7Ded31dgXyBpKB3g8uGyh8wPwh/6Npou3H3xu+F/MKrRVZFJUVfN/E2Xf3R+sfSH8c3J23u2uKwZe9W3FbR1p5t7tsOFSsV5xYPbA/a3rSDsaNwx/udi3ZeKbErqdxF2iXd1VcaWNqy22D31t1fy1LK7pZ7ljdUaFZsrPi4h7/n1l6PvfWVWpVFlV/2Cffd2++7v6nKqKrkAO5AzoFnB6MOdv7E/Km2WqO6qPpbjaim71DYoY5ax9raw5qHt9TBddK6oSPxR24e9TraUm9Rv7+B3lB0DByTHnv5c8LPPccDjrefYJ6oP2l4sqKR2ljYBDUtaxppTmnua4lt6T7lf6q91aW18RfLX2radNvKT6uc3nKGdCb/zPjZ3LOj58Tnhs8nnx9oX9T+8ELMhTsd8zq6LgZcvHzJ59KFTlbn2cuul9uuOF85dZV5tfmaw7Wm6/bXG3+1/7Wxy6Gr6YbjjZabTjdbu+d2n7nlfuv8ba/bl+5w7ly7G3y3uyey515vfG/fPf69F/fT7795kPNg7OGaR9hHhY8VH5c80XxS9Zvpbw19Dn2n+736rz8Nf/pwgDfw6ves378O5j+jPCt5rvO89oXNi7Yhn6GbL+e/HHwlfjU2XPCH0h8Vr01en/zT48/rIzEjg28kb8bfbnqn/q7mvd379tHQ0ScfMj6MfSz8pP7p0Gfm584v0V+ejy35iv9a+s30W+v3gO+PxjPGx8VcCXdyFEBQhZOSAHhbAwAlFgDqTXR+mD81T08KNPUNMEngP/HUzD0pDgDUo2ZiLGKfA+AYqkZr0NweAEyMRBEeALa1len07Ds5p08IDv1i2ec1Qfe3x68B/5CpGf4vff/TgomsduCf9l9quQbBRkPArAAAAIplWElmTU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAIdpAAQAAAABAAAATgAAAAAAAACQAAAAAQAAAJAAAAABAAOShgAHAAAAEgAAAHigAgAEAAAAAQAAAfygAwAEAAAAAQAAAdoAAAAAQVNDSUkAAABTY3JlZW5zaG90TzBVXwAAAAlwSFlzAAAWJQAAFiUBSVIk8AAAAdZpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IlhNUCBDb3JlIDYuMC4wIj4KICAgPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4KICAgICAgPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIKICAgICAgICAgICAgeG1sbnM6ZXhpZj0iaHR0cDovL25zLmFkb2JlLmNvbS9leGlmLzEuMC8iPgogICAgICAgICA8ZXhpZjpQaXhlbFlEaW1lbnNpb24+NDc0PC9leGlmOlBpeGVsWURpbWVuc2lvbj4KICAgICAgICAgPGV4aWY6UGl4ZWxYRGltZW5zaW9uPjUwODwvZXhpZjpQaXhlbFhEaW1lbnNpb24+CiAgICAgICAgIDxleGlmOlVzZXJDb21tZW50PlNjcmVlbnNob3Q8L2V4aWY6VXNlckNvbW1lbnQ+CiAgICAgIDwvcmRmOkRlc2NyaXB0aW9uPgogICA8L3JkZjpSREY+CjwveDp4bXBtZXRhPgqm56/bAAAAHGlET1QAAAACAAAAAAAAAO0AAAAoAAAA7QAAAO0AABR+YvRmXQAAFEpJREFUeAHs3H2sluddB/Dr4ay82I3NrTu8bKeJ5FhfyMqsmqB2/yiyUkarYmkiJBpqcgoHmkELaUtL+UNt/2oXk8VjahZt0FDi7GaW1CntP6u6RI1bFt8bmqwbi4XNjRcLLeUx54mHEqDl3Pd9Pde5rvv+8A/n5b6u63d9vif5cuDh9M6cvtAPfhEgQIAAAQKtFugp/Fbn63IECBAgQGAgoPB9IRAgQIAAgQ4IKPwOhOyKBAgQIEBA4fsaIECAAAECHRBQ+B0I2RUJECBAgIDC9zVAgAABAgQ6IKDwOxCyKxIgQIAAAYXva4AAAQIECHRA4JqFv2v3vZUZnnpyqvIaCwgQIECAAIHhCVyz8KscPfOHA4VfRc2zBAgQIEBg+AIKf/jGTiBAgAABAnMuoPDnPAIDECBAgACB4Qso/OEbO4EAAQIECMy5gMKf8wgMQIAAAQIEhi+g8Idv7AQCBAgQIDDnAr2pqaf7d2/aEubPX9B4GK/Sb0xoAwIECBAgMBSB3s6d9/XHxm4Mk9t3Nz5A4TcmtAEBAgQIEBiKQO/FF17qH3r2mUHhj4/f1OgQhd+Iz2ICBAgQIDA0gd6J46f7D+/bHdasWRfW335no4MUfiM+iwkQIECAwNAEBi/a27N3R1i16pawZfPWRgcp/EZ8FhMgQIAAgaEJDAr/0f17wrJly8P2bbsaHaTwG/FZTIAAAQIEhiYwKPz9j+0No6NLw47JZi/cU/hDy8nGBAgQIECgkcDFwl+yZGnjV+or/EZZWEyAAAECBIYmMCj8fY/cH1asGA/3bN3W6CCF34jPYgIECBAgMDSB3qmT5/sP7JkMq1ffGjbdtbnRQQq/EZ/FBAgQIEBgaAK9V44e6z/+xIGw7rYNYe3a9Y0OUviN+CwmQIAAAQJDE+gdPvxc/8iR58NDDx4YvHCvyUkKv4metQQIECBAYHgCvYmJif7KlTc3/vf76REV/vCCsjMBAgQIEGgi0Dt48FD/jg0bw8jISJN9BmsVfmNCGxAgQIAAgaEIDF6lH2tnhR9L0j4ECBAgQCCugMKP62k3AgQIECCQpYDCzzIWQxEgQIAAgbgCCj+up90IECBAgECWAgo/y1gMRYAAAQIE4goo/LiediNAgAABAlkKKPwsYzEUAQIECBCIK6Dw43rajQABAgQIZCmg8LOMxVAECBAgQCCugMKP62k3AgQIECCQpYDCzzIWQxEgQIAAgbgCCj+up90IECBAgECWAgo/y1gMRYAAAQIE4goo/LiediNAgAABAlkKKPwsYzEUAQIECBCIK6Dw43rajQABAgQIZCmg8LOMxVAECBAgQCCugMKP62k3AgQIECCQpYDCzzIWQxEgQIAAgbgCCj+up90IECBAgECWAgo/y1gMRYAAAQIE4goo/LiediNAgAABAlkKKPwsYzEUAQIECBCIK6Dw43rajQABAgQIZCmg8LOMxVAECBAgQCCugMKP62k3AgQIECCQpYDCzzIWQxEgQIAAgbgCCj+up90IECBAgECWAgo/y1gMRYAAAQIE4goo/LiediNAgAABAlkKKPwsYzEUAQIECBCIK6Dw43rajQABAgQIZCmg8LOMxVAECBAgQCCugMKP62k3AgQIECCQpYDCzzIWQxEgQIAAgbgCCj+up90IECBAgECWAgo/y1gMRYAAAQIE4goo/LiediNAgAABAlkKKPwsYzEUAQIECBCIK6Dw43rajQABAgQIZCmg8LOMxVAECBAgQCCugMKP62k3AgQIECCQpYDCzzIWQxEgQIAAgbgCCj+up90IECBAgECWAgo/y1gMRYAAAQIE4goo/LiediNAgAABAlkKKPwsYzEUAQIECBCIK6Dw43rajQABAgQIZCmg8LOMxVAECBAgQCCugMKP62k3AgQIECCQpYDCzzIWQxEgQIAAgbgCCj+up90IECBAgECWAgo/y1gMRYAAgTIE3nyjH779X+fC8VffCCe/+1Y49/qF0L8QZ/bevBAWLJoXFn9oJHx4bH74yI8uCNfN78XZvIO7KPwOhu7KBAgQaCpw9Ouvh3/9+zPh5a+93nSrSuvHP74o/OTPXR9WrFpUaZ2HQ1D4vgoIECBAYNYC3/z3s+GrXzoZjr18btZrhvHg8vEFYfWnFocbf3zhMLZv5Z4Kv5WxuhQBAgTiC7z03A/CP375ZPyNG+z4M59cHG791fc32KE7SxV+d7J2UwIECNQW+NIfnggv/3Pav76f7bDjP7UofGrihtk+3tnnFH5no3dxAgQIzE7gi589EV75Rp5lP3ODH/nYonDnpNKf8bja7wr/aio+RoAAAQIDgRf+9H/CN75yugiNj33iveGXNv9wEbPOxZAKfy7UnUmAAIECBP7tq2fCl//4ewVM+vaIn/ytD4afWH392x/w1kUBhX+RwhsECBAgMCNw4a1++Ny+74TT339r5kNF/P7eD4yErb+7LMwb8f/1Lw9M4V8u4n0CBAgQCP/wVyfD337hB0VK/MKvvD/87G2Li5x9mEMr/GHq2psAAQKFCnzuke+EkyfOFzn94hveE7b+zrIiZx/m0Ap/mLr2JkCAQIEC0z9c5y8+c7zAyd8e+dc+/WE/lOdtjsFbCv8yEO8SIECg6wI5/oCdqpn4gTxXiin8K018hAABAp0W+PxTr4VX/2Nuf3Ru0wDGfmxB2LhrtOk2rVqv8FsVp8sQIECgucAfPXisuFfnX37r6Vfr//YTyy//cKffV/idjt/lCRAgcKXA709+K0z/t7ySf03/t7z7PvvRkq8QfXaFH53UhgQIEChb4DP3vlr2Bf5/+k9PjbXiHrEuofBjSdqHAAECLRFQ+C0J8rJrKPzLQLxLgACBrgso/HZ+BSj8dubqVgQIEKgtoPBr02W9UOFnHY/hCBAgkF5A4ac3T3Giwk+h7AwCBAgUJKDwCwqrwqgKvwKWRwkQINAFAYXfzpQVfjtzdSsCBAjUFlD4temyXqjws47HcAQIEEgvoPDTm6c4UeGnUHYGAQIEChJQ+AWFVWFUhV8By6MECBDogoDCb2fKCr+duboVAQIEagso/Np0WS9U+FnHYzgCBAikF1D46c1TnKjwUyg7gwABAgUJKPyCwqowam9q6un+3Zu2hPnzF1RYdvVHd+2+d/CJp56cuvoDPkqAAAEC2Qso/OwjqjVgb+fO+/pjYzeGye27a21w6SKFf6mGtwkQIFCmgMIvM7drTd178YWX+oeefWZQ+OPjN13r+Xf9vMJ/Vx6fJECAQBECCr+ImCoP2Ttx/HT/4X27w5o168L62++svMGlCxT+pRreJkCAQJkCCr/M3K419eBFe3v27girVt0Stmzeeq3n3/XzCv9deXySAAECRQgo/CJiqjzkoPAf3b8nLFu2PGzftqvyBpcuUPiXanibAAECZQoo/DJzu9bUg8Lf/9jeMDq6NOyYvPKFezMlfq2NLv28V+lfquFtAgQIlCWg8MvKa7bTXiz8JUuWXvWV+gp/tpSeI0CAQDsEFH47crz8FoPC3/fI/WHFivFwz9Ztl3++0vszfzjwHX4lNg8TIEAgKwGFn1Uc0YbpnTp5vv/AnsmwevWtYdNdmxttrPAb8VlMgACBLAQUfhYxRB+i98rRY/3HnzgQ1t22Iaxdu77RAQq/EZ/FBAgQyEJA4WcRQ/QheocPP9c/cuT58NCDBwYv3GtygsJvomctAQIE8hBQ+HnkEHuK3sTERH/lypsb//v99GAKP3Y89iNAgEB6AYWf3jzFib2DBw/179iwMYyMjDQ+T+E3JrQBAQIE5lxA4c95BEMZYPAq/Vg7K/xYkvYhQIDA3Ako/LmzH+bJCn+YuvYmQIBAgQIKv8DQZjGywp8FkkcIECDQJQGF3860FX47c3UrAgQI1BZQ+LXpsl6o8LOOx3AECBBIL6Dw05unOFHhp1B2BgECBAoSUPgFhVVhVIVfAcujBAgQ6IKAwm9nygq/nbm6FQECBGoLKPzadFkvVPhZx2M4AgQIpBdQ+OnNU5yo8FMoO4MAAQIFCSj8gsKqMKrCr4DlUQIECHRBQOG3M2WF385c3YoAAQK1BRR+bbqsFyr8rOMxHAECBNILKPz05ilOVPgplJ1BgACBggQUfkFhVRhV4VfA8igBAgS6IKDw25mywm9nrm5FgACB2gIKvzZd1gsVftbxGI4AAQLpBRR+evMUJyr8FMrOIECAQEECCr+gsCqMqvArYHmUAAECXRBQ+O1MWeG3M1e3IkCAQG0BhV+bLuuFCj/reAxHgACB9AIKP715ihMVfgplZxAgQKAgAYVfUFgVRlX4FbA8SoAAgS4IKPx2pqzw25mrWxEgQKC2gMKvTZf1QoWfdTyGI0CAQHoBhZ/ePMWJCj+FsjMIECBQkIDCLyisCqMq/ApYHiVAgEAXBBR+O1NW+O3M1a0IECBQW0Dh16bLeqHCzzoewxEgQCC9gMJPb57iRIWfQtkZBAgQKEhA4RcUVoVRFX4FLI8SIECgCwIKv50pK/x25upWBAgQqC2g8GvTZb1Q4Wcdj+EIECCQXkDhpzdPcaLCT6HsDAIECBQkoPALCqvCqAq/ApZHCRAg0AUBhd/OlBV+O3N1KwIECNQWUPi16bJeqPCzjsdwBAgQSC+g8NObpzhR4adQdgYBAgQKElD4BYVVYVSFXwHLowQIEOiCgMJvZ8oKv525uhUBAgRqCyj82nRZL1T4WcdjOAIECKQXUPjpzVOcqPBTKDuDAAECBQko/ILCqjCqwq+A5VECBAh0QUDhtzNlhd/OXN2KAAECtQUUfm26rBcq/KzjMRwBAgTSCyj89OYpTlT4KZSdQYAAgYIEFH5BYVUYVeFXwPIoAQIEuiCg8NuZssJvZ65uRYAAgdoCCr82XdYLFX7W8RiOAAEC6QUUfnrzFCcq/BTKziBAgEBBAgq/oLAqjKrwK2B5lAABAl0QUPjtTFnhtzNXtyJAgEBtAYVfmy7rhQo/63gMR4AAgfQCCj+9eYoTFX4KZWcQIECgIAGFX1BYFUZV+BWwPEqAAIEuCCj8dqas8NuZq1sRIECgtoDCr02X9UKFn3U8hiNAgEB6AYWf3jzFiQo/hbIzCBAgUJCAwi8orAqjKvwKWB4lQIBAFwQUfjtTVvjtzNWtCBAgUFtA4demy3qhws86HsMRIEAgvYDCT2+e4kSFn0LZGQQIEChIQOEXFFaFURV+BSyPEiBAoAsCCr+dKSv8dubqVgQIEKgtoPBr02W9UOFnHY/hCBAgkF5A4ac3T3Giwk+h7AwCBAgUJKDwCwqrwqgKvwKWRwkQINAFAYXfzpQVfjtzdSsCBAjUFlD4temyXqjws47HcAQIEEgvoPDTm6c4UeGnUHYGAQIEChJQ+AWFVWFUhV8By6MECBDogoDCb2fKCr+duboVAQIEagso/Np0WS9U+FnHYzgCBAikF1D46c1TnKjwUyg7gwABAgUJKPyCwqowqsKvgOVRAgQIdEFA4bczZYXfzlzdigABArUFFH5tuqwXKvys4zEcAQIE0gso/PTmKU5U+CmUnUGAAIGCBBR+QWFVGFXhV8DyKAECBLogoPDbmbLCb2eubkWAAIHaAgq/Nl3WCxV+1vEYjgABAukFFH568xQnKvwUys4gQIBAQQIKv6CwKoyq8CtgeZQAAQJdEFD47UxZ4bczV7ciQIBAbQGFX5su64UKP+t4DEeAAIH0Ago/vXmKExV+CmVnECBAoCABhV9QWBVGVfgVsDxKgACBLggo/HamrPDbmatbESBAoLaAwq9Nl/VChZ91PIYjQIBAegGFn948xYkKP4WyMwgQIFCQgMIvKKwKoyr8ClgeJUCAQBcEFH47U1b47czVrQgQIFBbQOHXpst6ocLPOh7DESBAIL2Awk9vnuJEhZ9C2RkECBAoSEDhFxRWhVEVfgUsjxIgQKALAgq/nSkr/Hbm6lYECBCoLaDwa9NlvbA3NfV0/+5NW8L8+QsaD7pr972DPZ56cqrxXjYgQIAAgbkRUPhz4z7sU3s7d97XHxu7MUxu3934LIXfmNAGBAgQmHMBhT/nEQxlgN6LL7zUP/TsM4PCHx+/qdEhCr8Rn8UECBDIQkDhZxFD9CF6J46f7j+8b3dYs2ZdWH/7nY0OUPiN+CwmQIBAFgIKP4sYog8xeNHenr07wqpVt4Qtm7c2OkDhN+KzmAABAlkIKPwsYog+xKDwH92/Jyxbtjxs37ar0QEKvxGfxQQIEMhCQOFnEUP0IQaFv/+xvWF0dGnYMXnlC/dmSrzKyV6lX0XLswQIEMhLQOHnlUesaS4W/pIlS6/6Sn2FX436jbMXwtGvnw3f+s+z4bVX3wwnv3s+nPvfC6Hfr7bPOz3d64Ww4IfmhcUfek8YHbsufPSmhWHFqoVh/sJ577TExwkQIFBJQOFX4irm4UHh73vk/rBixXi4Z+u2RoPP/OGgi9/hn/j2m+FrL54K//J3Z6KV+2zDmP5DwMqfvz58/BffF274yHWzXeY5AgQIXFVA4V+VpfgP9k6dPN9/YM9kWL361rDprs2NLtTVwv/K578f/ulvTjWyi7X4p3/5feETGz8Qazv7ECDQQQGF387Qe68cPdZ//IkDYd1tG8Latesb3bJrhT/9Xf1f/8n3wmvffKORW+zFozfOD2t/84O+248Naz8CHRFQ+O0Munf48HP9I0eeDw89eGDwwr0m1+xS4R97+Vz4yz84Ec6eudCEbGhrF14/L9yx7YawfLz5j0we2pA2JkAgSwGFn2UsjYfqTUxM9FeuvLnxv99PT9KVwp/+zv7Pn3wt27Kf+aqYLv1f3z3qO/0ZEL8TIDArAYU/K6biHuodPHiof8eGjWFkZKTx8F0p/D/7vf/O7q/x3ym86b/e/42Hl7zTp32cAAECVwgo/CtIWvGBwav0Y92kC4Wf0wv0ZpubF/LNVspzBAhMCyj8dn4d/B8AAAD//7NJLh4AABrlSURBVO3cfbBdZXXH8efcKzeJ0Ugh5LU3TjNXSxslvrRjWvCfNo1BBNqiOEPiKEEnuQSQBMIgIRiHVvlHos5orkPH12gjo6U6jGIb+ENAZdRBB1AcGRgTEwkkEPKekNxTzuncOyb7CfzO3Wvv86znfvmHZGedtff+rLWeRS43aRzYP9wMRv+sWr2inWnD7UNGGdNKs2v7i2HTrU+n9VDi0yxdNyNMnX2aGE0YAgiMZ4HPrNiWxetfO9SfxXtYvUSDha9Tbvn6c+HRBw/oH0go8k3nTg4LP3BGQk/EoyCAQKoCLPxUK1PuuVj4ot/Rw8Nh46rtoWn29RDxxkZhjUYIgxtmh76JPUYZSYMAArkKsPDzrCwLX6zr4w8dDPd8ebcYnWbY4svPDGe/49VpPhxPhQACyQiw8JMphemDsPBFTs9fzh95Rb6sPyLBvxFA4OUEWPgvp+P311j4Yu2++cmd4ZmtR8XoNMOmzekLl900Pc2H46kQQCAZARZ+MqUwfRAWvsg5dN32cPjAsBidZtjEyT1hxadnp/lwPBUCCCQjwMJPphSmD8LCFzk/O7jN7Tfsjbxi6xv3PrqRP6Yy4sG/EUAgLsDCj7t4v8rCFyvIAIhQhCGAgHsBzjv3JYy+AAs/ylK8yAAUTbiCAAJ5CnDe5VlXFr5YVwZAhCIMAQTcC3DeuS9h9AVY+FGW4kUGoGjCFQQQyFOA8y7PurLwxboyACIUYQgg4F6A8859CaMvwMKPshQvMgBFE64ggECeApx3edaVhS/WlQEQoQhDAAH3Apx37ksYfQEWfpSleJEBKJpwBQEE8hTgvMuzrix8sa4MgAhFGAIIuBfgvHNfwugLsPCjLMWLDEDRhCsIIJCnAOddnnVl4Yt1ZQBEKMIQQMC9AOed+xJGX4CFH2UpXmQAiiZcQQCBPAU47/KsKwtfrCsDIEIRhgAC7gU479yXMPoCLPwoS/EiA1A04QoCCOQpwHmXZ11Z+GJdGQARijAEEHAvwHnnvoTRF2DhR1mKFxmAoglXEEAgTwHOuzzrysIX68oAiFCEIYCAewHOO/cljL4ACz/KUrzIABRNuIIAAnkKcN7lWVcWvlhXBkCEIgwBBNwLcN65L2H0BVj4UZbiRQagaMIVBBDIU4DzLs+6svDFujIAIhRhCCDgXoDzzn0Joy/Awo+yFC8yAEUTriCAQJ4CnHd51pWFL9aVARChCEMAAfcCnHfuSxh9ARZ+lKV4kQEomnAFAQTyFOC8y7OuLHyxrgyACEUYAgi4F+C8c1/C6Auw8KMsxYsMQNGEKwggkKcA512edWXhi3VlAEQowhBAwL0A5537EkZfgIUfZSleZACKJlxBAIE8BTjv8qwrC1+sKwMgQhGGAALuBTjv3Jcw+gIs/ChL8SIDUDThCgII5CnAeZdnXVn4Yl0ZABGKMAQQcC/Aeee+hNEXYOFHWYoXGYCiCVcQQCBPAc67POvKwhfrygCIUIQhgIB7Ac479yWMvgALP8pSvMgAFE24ggACeQpw3uVZVxa+WFcGQIQiDAEE3Atw3rkvYfQFWPhRluJFBqBowhUEEMhTgPMuz7qy8MW6MgAiFGEIIOBegPPOfQmjL8DCj7IULzIARROuIIBAngKcd3nWlYUv1pUBEKEIQwAB9wKcd+5LGH0BFn6UpXiRASiacAUBBPIU4LzLs64sfLGuDIAIRRgCCLgX4LxzX8LoC7DwoyzFiwxA0YQrCCCQpwDnXZ51ZeGLdWUARCjCEEDAvQDnnfsSRl+AhR9lKV5kAIomXEEAgTwFOO/yrCsLX6wrAyBCEYYAAu4FOO/clzD6Aiz8KEvxIgNQNOEKAgjkKcB5l2ddWfhiXRkAEYowBBBwL8B5576E0Rdg4UdZihcZgKIJVxBAIE8Bzrs868rCF+vKAIhQhCGAgHsBzjv3JYy+AAs/ylK8yAAUTbiCAAJ5CnDe5VlXFr5YVwZAhCIMAQTcC3DeuS9h9AVY+FGW4kUGoGjCFQQQyFOA8y7PurLwxboyACIUYQgg4F6A8859CaMvwMKPshQvMgBFE64ggECeApx3edaVhS/WlQEQoQhDAAH3Apx37ksYfQEWfpSleJEBKJpwBQEE8hTgvMuzrix8sa4MgAhFGAIIuBfgvHNfwugLsPCjLMWLDEDRhCtpCbx4tBm2/+5IeHbb0bB39/Fw5NBwaA7bPGOjJ4QJk3rClDN7w1n9fWH2GyaE0/oaNsnJkpwA511yJTF5IBa+yMgAiFCE1S7w5K8OhV//5EB44peHar33wFsmhb/+u8lh7vxJtd6Xm1UvwHlXvXE37sDCF9UZABGKsNoEtj5+OPz07r1hxxNHartn7EazBiaEBe+ZEuacPTH2y1xzKMB557BowiOz8AWkVggDIEIRVovAA3e9EH7+w7213Eu9yd+8a0o4719ep4YTl7AA513CxSnxaCx8EY8BEKEIq1zg7i/uCk88XO+X79WXGnjrpPCe5VPVcOISFeC8S7QwJR+LhS8CMgAiFGGVCnz387vCU4+kuexHXvwv3jwpXLySpT/i4fHfnHceq/bKz8zCf2WjdgQDIEIRVpnAvd94Pjxy//7K8lsmfvM7XxP+ccmfWaYkV40CnHc1Ytd4Kxa+iM0AiFCEVSLwm58eCD/8ynOV5K4q6bs+dEb4qwWTq0pP3goFOO8qxO1iaha+iM8AiFCEmQsMH2+GL639Y9i/57h57ioTvub03rDs32eGnl7+vH6VzlXk5ryrQrX7OVn4Yg0YABGKMHOBn92zNzz43y+Y560j4bn//Lrwt4un1HEr7mEowHlniJlQKha+WAwGQIQizFzgSzf/Mezddcw8bx0Jp0x9VVj2bzPruBX3MBTgvDPETCgVC18sBgMgQhFmKtD6y3X+6zPPmuasO9m/XnsWfylP3egl78d5VxIw0Y+z8MXCMAAiFGGmAin+BTudviB/IU+nYt2P57zrfg2qeAIWvqjKAIhQhJkKfGfDM2Hbb7v7V+eWfaH+v5wQLlk1rWwaPl+jAOddjdg13oqFL2IzACIUYaYC/3HjDnffnX8yQOu79T9826yTL/PzhAU47xIuTolHY+GLeAyACEWYqcDnVv4htP5Ynud/Wn8s75rP/7nnVxh3z855l2fJWfhiXRkAEYowUwH6zpSTZKIAfSdCOQtj4YsFYwBEKMJMBeg7U06SiQL0nQjlLIyFLxaMARChCDMVoO9MOUkmCtB3IpSzMBa+WDAGQIQizFSAvjPlJJkoQN+JUM7CWPhiwRgAEYowUwH6zpSTZKIAfSdCOQtj4YsFYwBEKMJMBeg7U06SiQL0nQjlLIyFLxaMARChCDMVoO9MOUkmCtB3IpSzMBa+WDAGQIQizFSAvjPlJJkoQN+JUM7CWPhiwRgAEYowUwH6zpSTZKIAfSdCOQtj4YsFYwBEKMJMBeg7U06SiQL0nQjlLIyFLxaMARChCDMVoO9MOUkmCtB3IpSzMBa+WDAGQIQizFSAvjPlJJkoQN+JUM7CWPhiwRgAEYowUwH6zpSTZKIAfSdCOQtj4YsFYwBEKMJMBeg7U06SiQL0nQjlLKwxNHRH8/2XLg19fRNKP/qq1SvaOTbcPlQ6V2oJGIDUKjI+noe+Gx91Tu0t6bvUKmLzPI2rr76m2d8/J6y8cnXpjCz80oSVJ7h2qL/ye3ADOwEOXjtLMukC9J1u5Smycd+9DzQ3f+tr7YU/MPDGUs/Owi/FV8uHWfi1MJvdhIPXjJJEHQjQdx1gOQpt7Hp2f/OmtavDwoXnhwvefXGpR2fhl+Kr5cMs/FqYzW7CwWtGSaIOBOi7DrAchba/aW/NDVeF+fPfFpYuWVbq0Vn4pfhq+TALvxZms5tw8JpRkqgDAfquAyxHoe2Fv+6WNWHmzFnhysFVpR6dhV+Kr5YPs/BrYTa7CQevGSWJOhCg7zrAchTaXvi3fPyGMG3ajHDVyuI37o0s8U7eie/S70Sr3lgWfr3eZe/GwVtWkM+PRYC+G4ta+p8ZXfjTp8+Ifqc+C///i8gApN/MOT4hfZdjVdN/J/ou/RqN5QnbC3/tzdeFuXMHwhXLBseSY/QzI/9xwO/wR0mS+wG/w0+uJC/7QBy8L8vDL1YkQN9VBNvltI19e481r1+zMixYcF649H1LSj0OC78UXy0fZuHXwmx2Ew5eM0oSdSBA33WA5Si08dSTO5qfum19OH/xhWHRogtKPToLvxRfLR9m4dfCbHYTDl4zShJ1IEDfdYDlKLRx5513Nbds+UH42I3r29+4V+bZWfhl9Or5LAu/Hmeru3DwWkmSpxMB+q4TLT+xjeXLlzfnzTun9P+/b70yCz/9wrPw06/Rnz4hB++favDjugTou7qk671PY9Omzc2LLrwk9Pb2lr4zC780YeUJWPiVE5vegIPXlJNkogB9J0I5C2t/l77VM7PwrSSry8PCr862iswcvFWokvOVBOi7VxLy+essfLFuDIAIRZipAH1nykkyUYC+E6GchbHwxYIxACIUYaYC9J0pJ8lEAfpOhHIWxsIXC8YAiFCEmQrQd6acJBMF6DsRylkYC18sGAMgQhFmKkDfmXKSTBSg70QoZ2EsfLFgDIAIRZipAH1nykkyUYC+E6GchbHwxYIxACIUYaYC9J0pJ8lEAfpOhHIWxsIXC8YAiFCEmQrQd6acJBMF6DsRylkYC18sGAMgQhFmKkDfmXKSTBSg70QoZ2EsfLFgDIAIRZipAH1nykkyUYC+E6GchbHwxYIxACIUYaYC9J0pJ8lEAfpOhHIWxsIXC8YAiFCEmQrQd6acJBMF6DsRylkYC18sGAMgQhFmKkDfmXKSTBSg70QoZ2EsfLFgDIAIRZipAH1nykkyUYC+E6GchbHwxYIxACIUYaYC9J0pJ8lEAfpOhHIWxsIXC8YAiFCEmQrQd6acJBMF6DsRylkYC18sGAMgQhFmKkDfmXKSTBSg70QoZ2EsfLFgDIAIRZipAH1nykkyUYC+E6GchbHwxYIxACIUYaYC9J0pJ8lEAfpOhHIWxsIXC8YAiFCEmQrQd6acJBMF6DsRylkYC18sGAMgQhFmKkDfmXKSTBSg70QoZ2EsfLFgDIAIRZipAH1nykkyUYC+E6GchbHwxYIxACIUYaYC9J0pJ8lEAfpOhHIWxsIXC8YAiFCEmQrQd6acJBMF6DsRylkYC18sGAMgQhFmKkDfmXKSTBSg70QoZ2EsfLFgDIAIRZipAH1nykkyUYC+E6GchbHwxYIxACIUYaYC9J0pJ8lEAfpOhHIWxsIXC8YAiFCEmQrQd6acJBMF6DsRylkYC18sGAMgQhFmKkDfmXKSTBSg70QoZ2EsfLFgDIAIRZipAH1nykkyUYC+E6GchbHwxYIxACIUYaYC9J0pJ8lEAfpOhHIWxsIXC8YAiFCEmQrQd6acJBMF6DsRylkYC18sGAMgQhFmKkDfmXKSTBSg70QoZ2EsfLFgDIAIRZipAH1nykkyUYC+E6GchbHwxYIxACIUYaYC9J0pJ8lEAfpOhHIWxsIXC8YAiFCEmQrQd6acJBMF6DsRylkYC18sGAMgQhFmKkDfmXKSTBSg70QoZ2EsfLFgDIAIRZipAH1nykkyUYC+E6GchbHwxYIxACIUYaYC9J0pJ8lEAfpOhHIWxsIXC8YAiFCEmQrQd6acJBMF6DsRylkYC18sGAMgQhFmKkDfmXKSTBSg70QoZ2EsfLFgDIAIRZipAH1nykkyUYC+E6GchbHwxYIxACIUYaYC9J0pJ8lEAfpOhHIWxsIXC8YAiFCEmQrQd6acJBMF6DsRylkYC18sGAMgQhFmKkDfmXKSTBSg70QoZ2EsfLFgDIAIRZipAH1nykkyUYC+E6GchbHwxYIxACIUYaYC9J0pJ8lEAfpOhHIWxsIXC8YAiFCEmQrQd6acJBMF6DsRylkYC18sGAMgQhFmKkDfmXKSTBSg70QoZ2EsfLFgDIAIRZipAH1nykkyUYC+E6GchbHwxYIxACIUYaYC9J0pJ8lEAfpOhHIWxsIXC8YAiFCEmQrQd6acJBMF6DsRylkYC18sGAMgQhFmKkDfmXKSTBSg70QoZ2EsfLFgDIAIRZipAH1nykkyUYC+E6GchbHwxYIxACIUYaYC9J0pJ8lEAfpOhHIWxsIXC8YAiFCEmQrQd6acJBMF6DsRylkYC18sGAMgQhFmKkDfmXKSTBSg70QoZ2EsfLFgDIAIRZipAH1nykkyUYC+E6GchbHwxYIxACIUYaYC9J0pJ8lEAfpOhHIWxsIXC8YAiFCEmQrQd6acJBMF6DsRylkYC18sGAMgQhFmKkDfmXKSTBSg70QoZ2EsfLFgDIAIRZipAH1nykkyUYC+E6GchbHwxYIxACIUYaYC9J0pJ8lEAfpOhHIWxsIXC8YAiFCEmQrQd6acJBMF6DsRylkYC18sGAMgQhFmKkDfmXKSTBSg70QoZ2EsfLFgDIAIRZipAH1nykkyUYC+E6GchbHwxYIxACIUYaYC9J0pJ8lEAfpOhHIWxsIXC8YAiFCEmQrQd6acJBMF6DsRylkYC18sGAMgQhFmKkDfmXKSTBSg70QoZ2EsfLFgDIAIRZipAH1nykkyUYC+E6GchbHwxYIxACIUYaYC9J0pJ8lEAfpOhHIWxsIXC8YAiFCEmQrQd6acJBMF6DsRylkYC18sGAMgQhFmKkDfmXKSTBSg70QoZ2EsfLFgDIAIRZipAH1nykkyUYC+E6GchbHwxYIxACIUYaYC9J0pJ8lEAfpOhHIWxsIXC8YAiFCEmQrQd6acJBMF6DsRylkYC18sGAMgQhFmKkDfmXKSTBSg70QoZ2EsfLFgDIAIRZipAH1nykkyUYC+E6GchbHwxYIxACIUYaYC9J0pJ8lEAfpOhHIWxsIXC8YAiFCEmQrQd6acJBMF6DsRylkYC18sGAMgQhFmKkDfmXKSTBSg70QoZ2EsfLFgDIAIRZipAH1nykkyUYC+E6GchbHwxYIxACIUYaYC9J0pJ8lEAfpOhHIWxsIXC8YAiFCEmQrQd6acJBMF6DsRylkYC18sGAMgQhFmKkDfmXKSTBSg70QoZ2EsfLFgDIAIRZipAH1nykkyUYC+E6GchbHwxYIxACIUYaYC9J0pJ8lEAfpOhHIWxsIXC/bZwW2h2RSDEw1rNEL46Mb+RJ+Ox4oJ0HcxFa5VLUDfVS3cnfwsfNF96Lrt4fCBYTE6zbCJk3vCik/PTvPheKqoAH0XZeFixQL0XcXAXUrPwhfhv/nJneGZrUfF6DTDps3pC5fdND3Nh+OpogL0XZSFixUL0HcVA3cpPQtfhN/y9efCow8eEKPTDHvTuZPDwg+ckebD8VRRAfouysLFigXou4qBu5SehS/CP/7QwXDPl3eL0WmGLb78zHD2O16d5sPxVFEB+i7KwsWKBei7ioG7lJ6FL8IfPTwcNq7a7vYb91rfsDe4YXbom9gjvjFhKQjQdylUYfw9A32XZ81Z+B3U1fOXufhyfgeFTiyUvkusIOPkcei7/ArNwu+gpru2vxg23fp0B59IJ3Tpuhlh6uzT0nkgnkQWoO9kKgINBeg7Q8xEUrHwOyzE/d/ZE37xv/s6/FR3w9/+T68N77zk9O4+BHcvJUDfleLjw2MUoO/GCJfoxxpDQ3c033/p0tDXN6H0I65avaKdY8PtQ6VzpZzA0x9Z4Y/ipdxJnT0bfdeZF9E2AvSdjWMKWRpXX31Ns79/Tlh55erSzzNeFn7rS13fvv2Z5P8intZftPPe1dP4Un7pzk4jAX2XRh3G21PQd/lUvHHfvQ80N3/ra+2FPzDwxlJvNl4WfgtpxxNHwvc27kp26beW/UWDU8OsgfJfuSnVFHzYVIC+M+UkmShA34lQiYc1dj27v3nT2tVh4cLzwwXvvrjU446nhd+Cav2X7/989bnk/ga+1pfxF33wDH5nX6qb0/0wfZdubXJ+MvrOf3Xb37S35oarwvz5bwtLlywr9UbjbeGPYKX0jS18g95IVfL/N32Xf41TfEP6LsWqaM/UXvjrblkTZs6cFa4cXKV96hRR43Xhtzha//X7y/v2hcd+fKD2v5yn9ZfqzPv7yeEt//Bafld/it7M9TJ9l2tl034v+i7t+pzq6doL/5aP3xCmTZsRrlpZ/Ma9kSV+qgRcP1GgpzkhTDr+hjBx+PWhb3h6eFXz9NDTnPhS0Etb2eSfZhhuHA7HGnvC0Z6d4XDP78Oh3t+9dO2ISXaS+BSg73zWzftT03fdqeBY/yTc6MKfPn1G9Dv1WfjdKSh3RQABBBBAICZQauGvvfm6MHfuQLhi2WAsN9dqEBj5D6uxFrKGR+QWGQrQdxkW1cEr0XfdKVJj395jzevXrAwLFpwXLn3fku48BXcNDABN0A0B+q4b6tyTvutODzSeenJH81O3rQ/nL74wLFp0QXeegruy8OmBrghw8HaFfdzflL7rTgs07rzzruaWLT8IH7txffsb97rzGNyVAaAHuiFA33VDnXvSd93pgcby5cub8+adw/+/747/6F0ZgFEKflCjAH1XIza3GhWg70Ypav1BY9Omzc2LLrwk9Pb21npjbnaiAANwogc/q0eAvqvHmbucKEDfnehR18/afyyvrptxn1MLMACntuFXqhOg76qzJfOpBei7U9tU+Sss/Cp1O8jNAHSARaiZAH1nRkmiDgTouw6wDENZ+IaYZVIxAGX0+OxYBei7scrxuTIC9F0ZvbF/loU/djvTTzIAppwkEwXoOxGKMFMB+s6UU0p2vHkssPAlquqDGIDqjblDUYC+K5pwpXoB+q5645Pv8OuDP2fhn4zCzxFAAAEEEMhN4Nu7h1j4uRWV90EAAQQQQOBkgVv/8BEW/sko/BwBBBBAAIGcBHYf2xk+se0KFn5OReVdEEAAAQQQOFngR3vvDnxJ/2QVfo4AAggggEBmAl/c+Ynw2MGf8Tv8zOrK6yCAAAIIIDAq0PrjeNf//r2BP5Y3SsIPEEAAAQQQyE/g8UMPhy88va79Yvw5/PzqyxshgAACCCDQFvj+85vCPXs2t3/MwqcpEEAAAQQQyFRgaOf60PpLd1r/sPAzLTKvhQACCCCAwNqtS8O+43vaECx8+gEBBBBAAIEMBV44vjus2/rB0Tdj4Y9S8AMEEEAAAQTyEXjk4EPhjp23jr4QC3+Ugh8ggAACCCCQj8D3n//GS9+w95+jL/R/jQPxMMm4PGIAAAAASUVORK5CYII=
8	I12	percentage of sales growth or decline in a period	average sales, as a key performance indicator in sales analysis, refers to the average revenue generated by a business or sales unit over a specific period. This metric is used to evaluate the performance of sales teams, products, or stores and to compare	درصدِ رشد و یا کاهش فروش در یک دوره	درصدِ رشد یا کاهش فروش در یک دوره، معیاری است که برای اندازه گیری تغییر در فروش یک سازمان در یک بازه زمانی خاص مورد استفاده قرار می گیرد. چنانچه  این نتیجه مثبت باشد، نشان دهنده رشد فروش است، در حالی که نتیجه منفی بیانگر کاهش فروش در این بازه خواهد بود. این معیار، بینشِ ارزشمندی را در مورد عملکرد یک سازمان نشان می دهد و ابزاری ضروری به منظور ارزیابی اثربخشی استراتژی های فروش و بازاریابی، درک روندهای بازار و تصمیم گیری های آگاهانه در خصوص کسب و کار است	2025-04-21 13:20:46.792613+00	data:image/png;base64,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
10	I40	Added Value of the Brand Network		ارزش افزون شده شبکه برند ما، در بازار		2025-04-22 08:22:52.84682+00	data:image/png;base64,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
9	I11	Sales system efficiency	Sales system efficiency refers to the effectiveness and productivity of the processes and tools used in the sales operations of a company. It encompasses various aspects such as lead generation, customer relationship management, sales pipeline management, order processing, and overall sales performance.An efficient sales system is one that maximizes the use of resources, minimizes waste, and optimizes the sales process to achieve the best possible results. This can involve streamlining workflows, utilizing technology and automation, improving sales training and coaching, and implementing effective sales strategies.Measuring sales system efficiency involves analyzing key performance indicators (KPIs) such as conversion rates, sales cycle length, customer acquisition cost, and sales per employee. By continuously evaluating and improving the efficiency of the sales system, companies can enhance their sales performance, increase revenue, and improve customer satisfaction	درصد پیشرفت سیستم فروش	کارایی سیستمِ فروش، به اثربخشی و بهره وری فرآیندها و ابزارهای مورد استفاده در عملیات فروش یک سازمان اشاره دارد. این شاخصِ شامل جنبه های مختلفی مانند تولید سرنخ، مدیریت ارتباط با مشتری، مدیریت فرآیند فروش، پردازش و ارسال سفارشات و عملکرد کلیِ فروش است.. یک سیستمِ فروشِ کارآمد، سیستمی است که استفاده از منابع را به حداکثر رسانده، ضایعات را حداقل کند و فرآیند فروش را به منظور دستیابی به بهترین نتیجه بهینه سازد. نتایجِ احتمالیِ سیستم فروش کارآمد می تواند شامل ساده سازی گردش کار، استفاده از فناوری و اتوماسیون، بهبود آموزش فروش و مربیگیری فروش و اجرای استراتژی های فروشِ موثر در سازمان باشد. اندازه گیری کارایی سیستم فروش شامل تجزیه و تحلیل شاخص های کلیدی عملکرد (KPI) سیستم فروش ، مانند نرخ تبدیل، طول چرخه فروش، هزینه جذب مشتری، فروش به ازای هر پرسنل و مواردی از این دست می باشد. با ارزیابی مستمر و بهبود کارایی سیستم فروش، سازمان ها می توانند عملکردِ فروش خود را افزایش دهند، درآمد بیشتری کسب نموده و مشتریان راضی و وفادارتری داشته باشند	2025-04-22 08:17:12.846066+00	data:image/png;base64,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
11	I43	Customer loyalty	The Repurchase Rate of Former Customers is a metric that indicates the percentage of a business's previous customers who, after a certain period, repurchase its products or services. This metric is one of the key tools for analyzing customer loyalty and the success of remarketing strategies.\r\nIt enables businesses to identify weaknesses in their services or products and improve the customer experience while offering attractive incentives (such as discounts or special offers) to boost customer return rates. A higher repurchase rate typically reflects greater customer satisfaction with the overall experience of the business.	درصد وفاداری مشتریان	شاخص نرخ خرید مجدد مشتریان سابق، معیاری است که نشان‌دهنده درصدی از مشتریان قبلی یک کسب‌وکار است که پس از مدتی دوباره اقدام به خرید محصولات یا خدمات آن کسب‌وکار کرده‌اند. این شاخص، یکی از ابزارهای کلیدی در تحلیل وفاداری مشتریان و موفقیت استراتژی‌های بازاریابی مجدد به شمار می‌رود. این شاخص به کسب‌وکارها این امکان را می‌دهد تا نقاط ضعف در خدمات یا محصولات خود را شناسایی کرده و با بهبود تجربه مشتری و ارائه مشوق‌های جذاب (مانند تخفیف‌ها یا پیشنهادات ویژه)، نرخ بازگشت مشتریان را افزایش دهند. نرخ خرید مجدد بالاتر معمولاً نشان‌دهنده رضایت بیشتر مشتریان از تجربه کلی با کسب‌وکار است	2025-08-04 12:23:11.561048+00	
12	I45	Retention Rate	The Repeat Purchase Rate is a key performance indicator in sales and marketing that reflects the percentage of customers who make additional purchases from a business after their initial purchase. This metric serves as a measure of customer loyalty and the business's success in building long-term relationships with its customers.It is directly linked to the long-term growth of the business, and an increase in this rate can ensure improved customer relationships and enhanced profitability.	نسبت مشتریان وفادار	یکی از شاخص‌های کلیدی عملکرد در فروش و بازاریابی است که نشان‌دهنده درصد مشتریانی است که پس از اولین خرید، مجدداً از یک کسب‌وکار خرید می‌کنند. این شاخص، معیاری برای ارزیابی وفاداری مشتریان و موفقیت کسب‌وکار در ایجاد روابط پایدار با مشتریان است. این شاخص به‌طور مستقیم با رشد بلندمدت کسب‌وکار ارتباط دارد و افزایش آن می‌تواند بهبود روابط مشتری و رشد سودآوری را تضمین کند	2025-08-04 12:28:18.278993+00	
13	I13	Customer growth percentage	Sales growth percentage is a key performance indicator in sales that reflects the changes in revenue generated from sales over a specific period compared to a previous period. This metric helps businesses assess the trend of sales growth or decline and measure the success of their sales and marketing strategies.Sales growth percentage indicates the financial health and growth potential of a business. A consistent decline in this metric may signal issues such as pricing problems, intense competition, or customer dissatisfaction, while positive growth indicates higher demand and market success.	درصد رشد مشتریان	درصد رشد فروش، یکی از شاخص‌های کلیدی عملکرد در حوزه فروش است که نشان‌دهنده تغییرات درآمد حاصل از فروش در یک بازه زمانی مشخص نسبت به بازه زمانی قبلی است. این شاخص به کسب‌وکارها کمک می‌کند تا روند رشد یا کاهش فروش خود را ارزیابی کرده و میزان موفقیت استراتژی‌های فروش و بازاریابی را بسنجند. درصد رشد فروش نشان‌دهنده سلامت مالی و پتانسیل رشد کسب‌وکار است. همچنین کاهش مداوم این شاخص می‌تواند نشانه مشکلات در قیمت‌گذاری، رقابت شدید یا نارضایتی مشتریان باشد، در حالی که رشد مثبت نشان‌دهنده تقاضای بالاتر و موفقیت در بازار می باشد	2025-08-04 12:32:23.157024+00	
14	I5	Lead generation cost per sales cycle	This metric helps businesses to understand the cost-effectiveness of their lead generation efforts in relation to the number of sales cycles completed. It provides insights into the efficiency and effectiveness of lead generation activities in converting leads into customers. Calculating this metric can help businesses to optimize their lead generation strategies and allocate resources more effectively	هزینه ایجاد سرنخ در یک دوره فروش	این شاخص شاملِ میزان هزینه ای است که سازمان در هر چرخه فروش در خصوص تولید سرنخ متحمل می شود. این معیار به کسب و کارها کمک می کند تا مقرون به صرفه بودنِ تلاش های تولید سرنخِ خود، در رابطه با تعداد چرخه های فروشِ تکمیل شده را درک کنند. همچنین بینش هایی را در مورد کارایی و اثربخشیِ فعالیت های تولید سرنخ در فرآیند  تبدیلِ سرنخ ها به مشتریان ارائه می دهد و به کسب و کارها کمک می کند تا استراتژی های تولیدِ سرنخ خود را بهینه کرده و منابعِ خود را در خصوص تولید و بدست آوردنِ سرنخ را به گونه موثرتری تخصیص دهند.	2025-08-04 13:47:13.210749+00	
15	I6	Lead generation cost	Lead generation cost refers to the expenses incurred by a company in acquiring potential customer leads for its products or services. This cost encompasses the various marketing and promotional activities aimed at attracting and capturing the interest of potential customers, with the ultimate goal of converting them into actual sales.Some common methods of lead generation include advertising, content marketing, search engine optimization (SEO), social media marketing, email marketing, and events. The cost of these activities, including advertising spend, content creation, marketing software, and personnel, all contribute to the lead generation cost.This provides insight into the cost-effectiveness of different lead generation strategies and helps in optimizing marketing budgets and resources.Understanding lead generation cost is essential for businesses to evaluate the return on investment (ROI) of their marketing efforts and make informed decisions about resource allocation and strategy adjustments	هزینه تولید سرنخ	هزینه تولید سرنخ، به تمامی هزینه هایی که یک سازمان در بدست آوردنِ مشتریانِ بالقوه متحمل می شود، اشاره دارد. این هزینه ها شامل کلیه فعالیت های بازاریابی و تبلیغاتی با هدفِ جذب و جلب توجه مشتریان بالقوه به منظور تبدیل کردن آنها به خریدار واقعی، می باشد.. این شاخص، بینشی در مورد صحیح بودن و مقرون به صرفه بودنِ استراتژی های مختلف تولید سرنخ را در اختیار سازمان قرار می دهد و  به بهینه سازی بودجه و منابع بازاریابی کمک می کند. درک هزینه تولید سرنخ برای کسب و کارها ضروری است ، چرا که بدینوسیله می توانند بازده سرمایه گذاری تلاش های بازاریابیِ خود را ارزیابی نموده و در مورد تخصیص منابع و تعدیلِ استراتژی های خود، تصمیمات آگاهانه تری را اتخاذ نمایند	2025-08-04 13:48:01.288554+00	
16	I7	Cost per lead	Cost per lead (CPL) is a metric used to measure the cost of acquiring a potential customer lead for a company's products or services. \r\nCPL is an important metric for businesses to understand because it helps them evaluate the effectiveness and cost-effectiveness of their lead generation efforts. By tracking CPL, companies can identify which lead generation channels and campaigns are most effective in generating high-quality leads and adjust their marketing strategies accordingly.\r\nA low CPL indicates that a company is generating leads at a lower cost, which can lead to higher ROI and profitability. On the other hand, a high CPL may indicate that a company needs to adjust its lead generation strategies or reduce marketing costs to improve efficiency.	سرانه سرنخ	سرانه سرنخ، معیاری است که به منظور اندازه گیری هزینه بدست آوردنِ مشتریان بالقوه برای محصولات و خدماتِ یک سازمان استفاده می شود. این معیارِ مهم به کسب و کارها کمک می کند اثربخشی و مقرون به صرفه بودنِ تلاش های خود در زمینه تولید سرنخ را ارزیابی کنند. با استفاده از این شاخص کسب و کارها می توانند متوجه شوند که کدام کانال های ارتباطی و یا کدام کمپین های تبلغاتیِ تولید سرنخ می تواند سرنخ های باکیفیت تر و موثرتری را در اختیار آنها قرار دهند و استراتژی های بازاریابی و تبلیغاتِ خود را بر آن اساس تنظیم نمایند. سرانه سرنخِ پائین، نشان دهنده این است که یک سازمان در حالِ تولید سرنخ با هزینه کمتر است که می تواند منجر به بازکشت سرمایه بازاریابی و سودآوری بیشتر شود. از سویی دیگر، سرانه سرنخ بالا، ممکن است نشان دهنده این باشد که یک سازمان می بایست استراتژی های تولید سرنخِ خود را بگونه ای تنظیم نماید تا هزینه های بازاریابی را کاهش داده و کارایی را بهبود بخشد	2025-08-04 13:49:10.984815+00	
\.


--
-- Data for Name: base_initialsettingbrand; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.base_initialsettingbrand (_id, "QA07", "timeInterval", "QA01", "createdAt", brandprofile_id, user_id, "QA08", "typeQA07") FROM stdin;
6	30	\N	90	2025-06-10 13:32:26.419331+00	\N	41	\N	immediately
5	30	\N	90	2025-05-25 08:08:06.294576+00	\N	6	\N	\N
4	30	\N	90	2025-05-08 08:31:59.711482+00	\N	\N	\N	\N
2	30	30	180	2025-03-03 12:13:19.684585+00	\N	\N	\N	\N
7	10	\N	90	2025-07-06 12:03:27.293358+00	15	6	\N	
8	30	\N	90	2025-07-15 12:03:39.891188+00	17	40	\N	
9	30	\N	90	2025-08-03 14:18:31.412151+00	21	\N	\N	lessThanOneYear
\.


--
-- Data for Name: base_payzarin; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.base_payzarin (_id, ref_id, price, "createdAt", user_id, "isPaid", "paidAt", plan_id) FROM stdin;
3	70908104801	990000000	2025-06-02 15:20:49.040947+00	6	t	2025-06-02 15:21:25+00	1
1	70837841401	990000000	2025-06-02 11:35:59.127472+00	41	t	2025-06-02 11:35:55+00	1
11	A000000000000000000000000000y5nyv31v	49000000	2025-07-05 14:24:18.744466+00	40	f	\N	1
10	709081048011	990000000	2025-06-12 09:11:19.809095+00	40	t	2025-07-12 09:11:15+00	1
12	7B120AYS	0	2025-08-03 14:15:06.875395+00	\N	t	2025-08-03 14:15:06.873551+00	2
13	7B120AYS	0	2025-08-03 14:53:15.134102+00	\N	t	2025-08-03 14:53:15.133297+00	2
\.


--
-- Data for Name: base_plan; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.base_plan (_id, name, duration, price, "withConsultant", "createdAt") FROM stdin;
1	اشتراک یک ساله / یک کسب و کار	365	990000000	f	2025-06-02 11:35:37.612802+00
2	اشتراک شش ماهه/ یک کسب و کار	180	0	f	2025-08-03 14:15:02.737175+00
\.


--
-- Data for Name: base_questionaffiliateretails; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.base_questionaffiliateretails (_id, "QB25", "QB26", "QB26a", "QB27", "QB27a", "QB28", "QB28a", "QB29", "QB29a", "QB30", "QB30a", "QB31", "QB31a", "QB31b", "QB31c", "QB32", "QB33", "QB33a", "QB39", "QB40", "QB41", "QB42", "QB43", "QB44", "QB45", "QB46", "QB47", "percentComplete", "createdAt", dataseries_id, "QB34", "QB34a", "QB35", "QB35a", "QB36", "QB36a", "QB37", "QB37a", "QB38", "QB38a", "QB38b", "QB38c", "QB48", "QB49", "QB50", "QB51", "QB52", "QB53", "QB54", "QB55", "QB251", "QB321", "QB461") FROM stdin;
5	بلی	0	0	0	0	0	0	0	0	0	0	0	0	0	0	بلی	0	0	\N	0	0	0	0	0	0	\N	0	60	2025-05-03 18:26:15.083436+00	\N	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	بلی	0	0	0	0	\N	\N	\N
10	خیر	0	0	0	0	0	0	0	0	0	0	0	0	0	0	خیر	0	0	خیر	0	0	0	0	0	0	خیر	0	100	2025-07-15 12:25:51.619461+00	30	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	خیر	0	0	0	0	خیر	خیر	خیر
6	خیر	0	0	0	0	0	0	0	0	0	0	0	0	0	0	\N	0	0	\N	0	0	0	0	0	0	\N	0	20	2025-05-27 10:20:58.245619+00	13	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	\N	0	0	0	0	خیر	\N	\N
9	خیر	0	0	0	0	0	0	0	0	0	0	0	0	0	0	بلی	22	0	بلی	30	5400000000	200	60000000000	70000000000	5000000000	بلی	45	100	2025-07-15 12:09:34.048002+00	29	1000000	0	100	0	40000000000	0	3000000000	0	2000000000	0	2000000000	0	20	2000000000000	1000000000000	خیر	0	0	0	0	خیر	خیر	بلی
2	بلی	3	1	3000	1000	10	2	300000000	500000000	400000000	300000000	2100000000	2100000000	9100000000	9100000000	خیر	0	0	خیر	0	0	0	0	0	0	خیر	0	100	2025-03-03 12:17:06.524281+00	3	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	خیر	0	0	0	0	\N	\N	\N
7	\N	0	0	0	0	0	0	0	0	0	0	0	0	0	0	خیر	0	0	خیر	0	0	0	0	0	0	خیر	0	80	2025-05-27 14:52:53.620755+00	\N	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	خیر	0	0	0	0	\N	خیر	خیر
4	خیر	120000000	120000000	120000000	120000000	120000000	120000000	120000000	120000000	120000000	0	0	0	0	0	خیر	0	0	خیر	0	0	0	0	0	0	بلی	24	100	2025-03-04 12:52:00.961125+00	5	0	0	0	0	0	0	0	0	0	0	0	0	0	2000000000	0	بلی	1	50000000	20000000	800000000	\N	\N	\N
8	خیر	0	0	0	0	0	0	0	0	0	0	0	0	0	0	خیر	0	0	خیر	0	0	0	0	0	0	خیر	0	100	2025-07-06 14:19:52.504667+00	27	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	خیر	0	0	0	0	خیر	خیر	خیر
1	بلی	1	1	1000	1000	20	10	300000000	5000000000	1000000000	1000000000	100000000	100000000	3000000000	2000000000	خیر	0	0	خیر	0	0	0	0	0	0	خیر	0	100	2025-02-20 10:21:18.044904+00	\N	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	خیر	0	0	0	0	\N	\N	\N
3	بلی	2	2	1000	500	10	5	320000000	3210000000	12000000	43000000	32000000	20000000	65000000	23000000000	خیر	0	0	خیر	0	0	0	0	0	0	خیر	0	100	2025-03-04 09:25:03.149976+00	\N	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	خیر	0	0	0	0	\N	\N	\N
\.


--
-- Data for Name: base_questioncommiunications; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.base_questioncommiunications (_id, "createdAt", dataseries_id, "percentComplete", "QB01", "QB02", "QB03", "QB04", "QB05", "QB06", "QB07", "QB08", "QB09", "QB10", "QB11", "QB12", "QB13", "QB14", "QB15", "QB16", "QB17", "QB18", "QB19", "QB20", "QB21", "QB22", "QB23", "QB24", "QB56", "QB57") FROM stdin;
10	2025-07-06 14:19:24.04192+00	27	100	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0
11	2025-07-15 12:08:23.471595+00	29	100	0	1000000000	2000000000	0	5000000000	0	1000000000	0	0	0	0	0	0	0	1000000000	0	0	4000000000	2000000000	4000000000	800000000	800000000	120000000	90000000000	210000000000	430000000
9	2025-05-25 15:02:08.114441+00	13	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0
8	2025-05-08 08:32:38.153469+00	10	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0
6	2025-05-03 18:43:41.231577+00	9	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0
5	2025-05-03 18:05:07.517874+00	\N	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	1	1	1	1	1	1	1	0	0
4	2025-03-04 12:40:45.80895+00	5	100	30000000	30000000	30000000	30000000	30000000	30000000	30000000	30000000	30000000	30000000	30000000	40000000	30000000	30000000	30000000	30000000	30000000	10000000	5000000	30000000	30000000	30000000	30000000	50000000	30000000	0
3	2025-03-04 09:23:56.072685+00	3	100	120000000	210000000	30000000	30000000	0	12000000	0	0	0	0	4330000000	0	0	0	0	1200000000	43000000	0	0	0	0	0	43000000000	230000000000	320000000	0
2	2025-03-03 12:15:40.83155+00	3	100	0	0	100000000	0	0	0	10000000000	0	30000000000	400000000	2100000000	3200000000	0	0	0	0	0	0	0	0	0	0	320000000000	3200000000000	300000000	0
7	2025-05-03 19:23:18.106271+00	\N	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0	0
1	2025-02-20 10:19:47.359656+00	\N	100	30000000	100000000	1000000	0	0	0	0	100000000	10000000000	1000000000	120000000	1300000000	0	0	0	0	0	0	0	0	0	0	300000000	20000000000	30000000	0
12	2025-07-15 12:23:50.146005+00	30	100	0	1000000000	0	0	300000000	0	0	200000000	80000000	50000000	0	0	0	0	0	0	0	300000000	400000000	0	0	0	0	5000000000	0	300000000
\.


--
-- Data for Name: base_questionfeedback; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.base_questionfeedback (_id, "QE01", "QE02", "QE03", "QE04", "QE05", "QE06", "QE07", "QE08", "QE09", "QE10", "QE11", "QE12", "QE13", "QE14", "QE15", "QE16", "percentComplete", "createdAt", dataseries_id, "QE15_type", "QE17", "QE18") FROM stdin;
2	2	2	500000000	21	45	2	12	0	0	2	0	0	2	0	1	2	100	2025-03-03 12:32:30.898129+00	3	روز	0	0
4	3	1	11000000	25	30	1	7	12	10	1	0	0	30	450000000	\N	0	100	2025-03-04 13:23:09.436377+00	5	\N	0	0
1	3	2	300000000	30	50	1	12	20	10	2	30	2000000000	10	300000000	10	3	100	2025-02-20 10:23:11.917355+00	\N	دقیقه	0	0
3	20	10	10	10	20	2	10	10	2	1	2	200000000	10	1000000000	1	1	100	2025-03-04 09:28:47.536043+00	\N	ساعت	0	0
5	0	0	0	0	0	0	0	0	0	0	0	0	0	0	\N	0	0	2025-05-27 15:35:37.457459+00	\N	\N	0	0
6	2	1	2	3	2	1	1	1	1	1	1	1	1	3	2	3	100	2025-07-06 14:25:51.348336+00	27	ساعت	1	1
7	100	50	10	90000	80000	30	2000	80000	20000	10	110000	3000000000	2000	30000000000	1	2100000000	100	2025-07-15 12:13:46.756513+00	29		1000	2000
8	10	20	1000000000	2000000	21000000	20	4000	3000	10000	10	2000000	5400000000	21000000	120000	1	54000000000	100	2025-07-15 12:27:41.921162+00	30	روز	1000	3000
\.


--
-- Data for Name: base_questionnaire; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.base_questionnaire (_id, "nameEn", "nameFa", "numberItems", color, "descEn", "descFa") FROM stdin;
1	1: Overview	۱: چشم انداز	8	#75AAFF	This questionnaire consists of 8 questions and aims to gather general and detailed information about the marketing and sales system of your business/brand.	این پرسشنامه دارای ۸ پرسش است و به دنبال کسب اطلاعات کلی و بیشتری از سیستم بازاریابی و فروش کسب و کار/برند شماست
2	2: Communications	۲: ارتباطات و نقاط تماس	9	#FFC701	This questionnaire contains 9 questions and aims to evaluate the efficiency and effectiveness of your business/brand's communications with its audience and customers	این پرسشنامه شامل ۹ پرسش است و به دنبال بررسی کارایی و اثربخشی ارتباطات کسب و کار/ برند شما با مخاطبین و مشتریان می باشد
3	3: points-of-sale	۳: نقاط فروش	8	#8E54E9	This questionnaire consists of 5 questions and is designed to evaluate the performance of your business/brand's point-of-sale systems.	این پرسش نامه دارای ۸ پرسش است و به دنبال بررسی عملکرد پایانه های فروش کسب و کار/برند شما می باشد
4	4: System Capacity	۴: ظرفیت سیستمی	4	#04D826	This questionnaire consists of 4 questions and aims to assess the capacities of your business/brand's sales and marketing system.	این پرسشنامه دارای ۴ پرسش است و به دنبال بررسی ظرفیت های سیستم فروش و بازاریابی کسب و کار/ برند شماست
5	5: Sales Process	۵: فرآیند فروش	8	#B441CA	This questionnaire comprises 8 questions and is designed to evaluate the efficiency and effectiveness of your business/brand's sales system and processes.	این پرسشنامه دارای ۸ پرسش است و با هدف بررسی کارایی و اثر بخشی سیستم و فرآیندهای فروش کسب و کار/ برند شما طراحی شده است
6	6: Feedbacks	۶: بازخوردها	۱۷	#01FF2A	This questionnaire consists of 17 questions and is designed to evaluate and measure your business/brand based on market and customer feedback.	این پرسشنامه شامل ۱۷ پرسش است و با هدف ارزیابی و اندازه گیری کسب و کار/ برند شما بر اساس بازخوردهای بازار و مشتری طراحی شده است
\.


--
-- Data for Name: base_questionnaire_answer; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.base_questionnaire_answer (_id, answer, is_valid, created_at, updated_at, dataseries_id, "questionnaireItems_id") FROM stdin;
62	70000000000	t	2025-08-01 05:19:14.133969+00	2025-08-01 05:19:14.134072+00	31	63
2		t	2025-07-22 14:13:31.406349+00	2025-07-22 14:13:31.406515+00	30	10
3		t	2025-07-22 14:13:31.565801+00	2025-07-22 14:13:31.565875+00	30	11
4	0	t	2025-07-22 14:13:47.195826+00	2025-07-22 14:13:47.195893+00	30	26
5	0	t	2025-07-22 14:13:47.342763+00	2025-07-22 14:13:47.342805+00	30	27
6	0	t	2025-07-22 14:13:47.488686+00	2025-07-22 14:13:47.488722+00	30	28
7	0	t	2025-07-22 14:13:47.638775+00	2025-07-22 14:13:47.638814+00	30	29
8	0	t	2025-07-22 14:13:47.782793+00	2025-07-22 14:13:47.782824+00	30	30
9	0	t	2025-07-22 14:13:47.952498+00	2025-07-22 14:13:47.952609+00	30	31
10	0	t	2025-07-22 14:13:48.106249+00	2025-07-22 14:13:48.106303+00	30	32
11	11111111	t	2025-07-22 15:02:21.639712+00	2025-07-22 15:02:21.639743+00	30	49
12	11111111	t	2025-07-22 15:02:21.640714+00	2025-07-22 15:02:21.640748+00	30	49
13	11111111	t	2025-07-22 15:02:21.798455+00	2025-07-22 15:02:21.798571+00	30	50
14	11111111	t	2025-07-22 15:02:21.799037+00	2025-07-22 15:02:21.799062+00	30	50
63	yes	t	2025-08-01 05:19:42.896698+00	2025-08-01 05:19:42.896728+00	31	105
64	2	t	2025-08-01 05:19:43.102063+00	2025-08-01 05:19:43.102113+00	31	106
65	1000	t	2025-08-01 05:19:43.323548+00	2025-08-01 05:19:43.323585+00	31	107
66	20	t	2025-08-01 05:19:43.523876+00	2025-08-01 05:19:43.523933+00	31	108
67	10000000000	t	2025-08-01 05:19:43.73752+00	2025-08-01 05:19:43.737546+00	31	109
68	5000000000	t	2025-08-01 05:19:44.188422+00	2025-08-01 05:19:44.188455+00	31	111
69	1000000000	t	2025-08-01 05:19:44.409285+00	2025-08-01 05:19:44.409317+00	31	110
70	yes	t	2025-08-01 05:22:10.356759+00	2025-08-01 05:22:10.356807+00	31	45
71	70	t	2025-08-01 05:22:10.719037+00	2025-08-01 05:22:10.719125+00	31	46
1	11111111	t	2025-07-22 11:15:31.085881+00	2025-07-29 05:46:44.907908+00	30	1
15	200	t	2025-07-28 12:58:16.892837+00	2025-07-29 05:46:45.040945+00	30	2
16	210	t	2025-07-28 12:58:17.045372+00	2025-07-29 05:46:45.171934+00	30	3
17	10	t	2025-07-28 12:58:33.43355+00	2025-07-29 05:46:48.72794+00	30	4
18	120000000000	t	2025-07-28 12:58:33.603497+00	2025-07-29 05:46:48.89958+00	30	5
19	200	t	2025-07-28 12:58:33.766666+00	2025-07-29 05:46:49.027497+00	30	6
20	12	t	2025-07-28 12:58:33.911163+00	2025-07-29 05:46:49.159897+00	30	7
21	120	t	2025-07-28 12:58:34.05645+00	2025-07-29 05:46:49.288624+00	30	8
22	no	t	2025-07-29 06:08:47.002396+00	2025-07-29 06:08:47.002466+00	30	45
23	no	t	2025-07-29 06:08:47.133768+00	2025-07-29 06:08:47.133824+00	30	47
24	20	t	2025-07-29 06:09:35.034868+00	2025-07-29 06:09:35.03495+00	30	51
25	15	t	2025-07-29 06:09:40.442607+00	2025-07-29 06:09:40.442645+00	30	52
26	12	t	2025-07-29 06:09:44.859115+00	2025-07-29 06:09:44.859181+00	30	53
27	11	t	2025-07-29 06:09:49.843734+00	2025-07-29 06:09:49.843767+00	30	54
28	12	t	2025-07-29 06:09:53.904906+00	2025-07-29 06:09:53.904949+00	30	55
29	12	t	2025-07-29 06:09:56.479042+00	2025-07-29 06:09:56.479087+00	30	56
30	10	t	2025-07-29 06:09:58.771698+00	2025-07-29 06:09:58.771734+00	30	57
31	no	t	2025-07-29 06:10:04.574635+00	2025-07-29 06:10:04.57467+00	30	58
72	yes	t	2025-08-01 05:22:10.951915+00	2025-08-01 05:22:10.951989+00	31	47
73	10	t	2025-08-01 05:22:11.169614+00	2025-08-01 05:22:11.169679+00	31	48
74	120000000000	t	2025-08-01 05:22:22.710511+00	2025-08-01 05:22:22.710535+00	31	49
75	20000000000	t	2025-08-01 05:22:22.927391+00	2025-08-01 05:22:22.92746+00	31	50
76	30	t	2025-08-01 05:35:37.896667+00	2025-08-01 05:35:37.896756+00	31	51
77	25	t	2025-08-01 05:35:43.46362+00	2025-08-01 05:35:43.463666+00	31	52
78	26	t	2025-08-01 05:35:53.633771+00	2025-08-01 05:35:53.633816+00	31	53
79	2	t	2025-08-01 05:35:57.365216+00	2025-08-01 05:35:57.365331+00	31	54
80	10	t	2025-08-01 05:36:02.482136+00	2025-08-01 05:36:02.482164+00	31	55
81	10	t	2025-08-01 05:36:05.949427+00	2025-08-01 05:36:05.949448+00	31	56
82	20	t	2025-08-01 05:36:09.167595+00	2025-08-01 05:36:09.16761+00	31	57
83	yes	t	2025-08-01 05:41:24.290456+00	2025-08-01 05:41:24.291227+00	31	123
84	12	t	2025-08-01 05:41:24.482473+00	2025-08-01 05:41:24.482499+00	31	124
85	12	t	2025-08-01 05:41:24.661573+00	2025-08-01 05:41:24.661609+00	31	125
86	12	t	2025-08-01 05:41:24.915822+00	2025-08-01 05:41:24.915851+00	31	127
87	12	t	2025-08-01 05:41:25.115759+00	2025-08-01 05:41:25.115783+00	31	126
32	120000000000	t	2025-07-30 10:59:24.85999+00	2025-08-01 20:49:31.325673+00	31	1
33	120	t	2025-07-30 10:59:25.158059+00	2025-08-01 20:49:31.698513+00	31	2
34	90	t	2025-07-30 10:59:25.356674+00	2025-08-01 20:49:32.020796+00	31	3
35	80	t	2025-07-30 10:59:59.971612+00	2025-08-01 20:49:37.702257+00	31	4
36	10000000000000	t	2025-07-30 11:00:00.300859+00	2025-08-01 20:49:38.24943+00	31	5
37	50	t	2025-07-30 11:00:00.663632+00	2025-08-01 20:49:38.841783+00	31	6
38	70	t	2025-07-30 11:00:01.055653+00	2025-08-01 20:49:39.162452+00	31	7
39	200	t	2025-07-30 11:00:01.334625+00	2025-08-01 20:49:39.492766+00	31	8
41	300000000	t	2025-07-30 12:43:00.493248+00	2025-08-04 15:21:50.243185+00	31	10
42	yes	t	2025-07-30 12:43:00.679215+00	2025-08-04 15:21:50.42859+00	31	72
43	200000000	t	2025-07-30 12:43:00.889428+00	2025-08-04 15:21:50.598593+00	31	15
44	yes	t	2025-07-30 12:43:01.371957+00	2025-08-04 15:21:50.812185+00	31	74
45	300000000	t	2025-07-30 12:43:02.020597+00	2025-08-04 15:21:50.985203+00	31	17
46	yes	t	2025-07-30 12:43:02.253488+00	2025-08-04 15:21:51.150969+00	31	82
47	1000000000	t	2025-07-30 12:43:02.473261+00	2025-08-04 15:21:51.322159+00	31	25
48	30000000	t	2025-07-30 12:43:56.892233+00	2025-08-04 15:21:54.587816+00	31	26
49	32000000	t	2025-07-30 12:43:57.307774+00	2025-08-04 15:21:54.768041+00	31	27
50	120000000	t	2025-07-30 12:43:57.526832+00	2025-08-04 15:21:54.95445+00	31	28
51	32000000	t	2025-07-30 12:43:57.703702+00	2025-08-04 15:21:55.134401+00	31	29
52	12000000	t	2025-07-30 12:43:57.879086+00	2025-08-04 15:21:55.319651+00	31	30
53	320000000	t	2025-07-30 12:43:58.075633+00	2025-08-04 15:21:55.496828+00	31	31
54	150000000000	t	2025-07-30 12:43:58.567266+00	2025-08-04 15:21:55.666453+00	31	32
96	yes	t	2025-08-02 07:41:40.150097+00	2025-08-04 15:26:00.955169+00	32	66
55	yes	t	2025-08-01 05:19:12.332025+00	2025-08-01 05:19:12.332096+00	31	43
56	10	t	2025-08-01 05:19:12.556263+00	2025-08-01 05:19:12.556322+00	31	33
57	20000	t	2025-08-01 05:19:12.772416+00	2025-08-01 05:19:12.772463+00	31	44
58	100	t	2025-08-01 05:19:13.163972+00	2025-08-01 05:19:13.164004+00	31	59
59	30000000000	t	2025-08-01 05:19:13.365786+00	2025-08-01 05:19:13.365855+00	31	61
60	20000000000	t	2025-08-01 05:19:13.738598+00	2025-08-01 05:19:13.738737+00	31	60
61	120000000	t	2025-08-01 05:19:13.932306+00	2025-08-01 05:19:13.932331+00	31	62
40	yes	t	2025-07-30 12:43:00.244806+00	2025-08-04 15:21:49.969687+00	31	67
92	7000000000	t	2025-08-02 07:14:44.691208+00	2025-08-02 07:52:19.032018+00	32	5
93	40	t	2025-08-02 07:14:44.813419+00	2025-08-02 07:52:19.42605+00	32	6
94	30	t	2025-08-02 07:14:44.946491+00	2025-08-02 07:52:20.760387+00	32	7
95	120	t	2025-08-02 07:14:45.069912+00	2025-08-02 07:52:21.104894+00	32	8
103	4000000000	t	2025-08-02 07:41:42.788831+00	2025-08-04 15:26:02.170649+00	32	17
90	40	t	2025-08-02 07:14:08.900447+00	2025-08-02 10:11:22.318928+00	32	3
91	60	t	2025-08-02 07:14:44.563363+00	2025-08-02 07:52:18.781269+00	32	4
105	1000000000	t	2025-08-02 07:42:22.696464+00	2025-08-04 15:26:04.515044+00	32	27
106	0	t	2025-08-02 07:42:22.918718+00	2025-08-04 15:26:04.699088+00	32	28
102	yes	t	2025-08-02 07:41:42.585493+00	2025-08-04 15:26:01.985481+00	32	74
97	100000000	t	2025-08-02 07:41:40.595+00	2025-08-04 15:26:01.120616+00	32	9
98	yes	t	2025-08-02 07:41:40.805424+00	2025-08-04 15:26:01.283012+00	32	67
100	yes	t	2025-08-02 07:41:41.215099+00	2025-08-04 15:26:01.623495+00	32	68
101	300000000	t	2025-08-02 07:41:42.269488+00	2025-08-04 15:26:01.801044+00	32	11
104	1000000000	t	2025-08-02 07:42:22.492882+00	2025-08-04 15:26:04.327064+00	32	26
107	120000000	t	2025-08-02 07:42:23.125633+00	2025-08-04 15:26:04.862875+00	32	29
89	50	t	2025-08-02 07:14:08.763165+00	2025-08-02 10:11:21.237325+00	32	2
111	yes	t	2025-08-02 08:07:48.70764+00	2025-08-02 08:07:48.707669+00	32	117
112	10	t	2025-08-02 08:07:48.90058+00	2025-08-02 08:07:48.900639+00	32	119
113	10000000000	t	2025-08-02 08:07:49.080659+00	2025-08-02 08:07:49.080683+00	32	120
114	1000000000	t	2025-08-02 08:07:49.260386+00	2025-08-02 08:07:49.260406+00	32	121
115	20000000000	t	2025-08-02 08:07:49.510379+00	2025-08-02 08:07:49.51042+00	32	122
116	yes	t	2025-08-02 08:08:44.919345+00	2025-08-02 08:08:44.919415+00	32	45
117	80	t	2025-08-02 08:08:45.117936+00	2025-08-02 08:08:45.118034+00	32	46
118	yes	t	2025-08-02 08:08:45.326997+00	2025-08-02 08:08:45.327045+00	32	47
119	80	t	2025-08-02 08:08:45.523106+00	2025-08-02 08:08:45.523133+00	32	48
120	30000000000	t	2025-08-02 08:09:02.028821+00	2025-08-02 08:09:02.028856+00	32	49
121	200000000	t	2025-08-02 08:09:02.228112+00	2025-08-02 08:09:02.228153+00	32	50
122	50	t	2025-08-02 08:09:29.609658+00	2025-08-02 08:09:29.609701+00	32	51
123	40	t	2025-08-02 08:09:35.372088+00	2025-08-02 08:09:35.372125+00	32	52
124	35	t	2025-08-02 08:10:47.738859+00	2025-08-02 08:10:47.738927+00	32	53
125	2	t	2025-08-02 08:10:52.431809+00	2025-08-02 08:10:52.431856+00	32	54
126	20	t	2025-08-02 08:10:58.864304+00	2025-08-02 08:11:07.678732+00	32	55
127	20	t	2025-08-02 08:11:11.143354+00	2025-08-02 08:11:11.143377+00	32	56
128	10	t	2025-08-02 08:11:17.632929+00	2025-08-02 08:11:51.538794+00	32	57
129	yes	t	2025-08-02 08:12:05.186678+00	2025-08-02 08:12:05.186723+00	32	123
130	10	t	2025-08-02 08:12:05.384575+00	2025-08-02 08:12:05.384618+00	32	124
131	1	t	2025-08-02 08:12:05.553969+00	2025-08-02 08:12:05.554075+00	32	125
132	10	t	2025-08-02 08:12:05.739853+00	2025-08-02 08:12:05.739875+00	32	127
133	10	t	2025-08-02 08:12:05.91979+00	2025-08-02 08:12:05.919831+00	32	126
134	2	t	2025-08-02 08:12:41.663367+00	2025-08-02 08:12:41.663409+00	32	128
135	3	t	2025-08-02 08:12:41.882739+00	2025-08-02 08:12:41.882775+00	32	129
136	30000000	t	2025-08-02 08:12:42.085498+00	2025-08-02 08:12:42.085531+00	32	130
137	120	t	2025-08-02 08:12:48.774805+00	2025-08-02 08:12:48.774839+00	32	131
138	20	t	2025-08-02 08:12:48.968954+00	2025-08-02 08:12:48.968981+00	32	132
139	3	t	2025-08-02 08:12:55.495696+00	2025-08-02 08:12:55.495723+00	32	133
140	30	t	2025-08-02 08:12:55.668242+00	2025-08-02 08:12:55.668292+00	32	134
141	20	t	2025-08-02 08:13:07.013105+00	2025-08-02 08:13:07.013136+00	32	135
142	10	t	2025-08-02 08:13:07.18969+00	2025-08-02 08:13:07.189723+00	32	136
143	2	t	2025-08-02 08:13:07.360016+00	2025-08-02 08:13:07.360044+00	32	138
144	100	t	2025-08-02 08:13:42.192874+00	2025-08-02 08:13:42.19293+00	32	137
145	10000000000	t	2025-08-02 08:13:42.412684+00	2025-08-02 08:13:42.412814+00	32	139
146	12000000000	t	2025-08-02 08:13:42.625772+00	2025-08-02 08:13:42.625801+00	32	140
147	30000000000	t	2025-08-02 08:13:42.830389+00	2025-08-02 08:13:42.830444+00	32	141
148	12000000000	t	2025-08-02 08:13:43.017602+00	2025-08-02 08:13:43.017665+00	32	142
149	1	t	2025-08-02 08:13:57.357292+00	2025-08-02 08:13:57.357343+00	32	143
150	5	t	2025-08-02 08:13:57.555762+00	2025-08-02 08:13:57.555825+00	32	144
151	10	t	2025-08-02 08:13:57.725334+00	2025-08-02 08:13:57.725352+00	32	145
88	10000000000	t	2025-08-02 07:14:08.627808+00	2025-08-02 10:11:21.077086+00	32	1
99	1200000000	t	2025-08-02 07:41:40.989871+00	2025-08-04 15:26:01.446851+00	32	10
108	0	t	2025-08-02 07:42:23.332354+00	2025-08-04 15:26:05.029908+00	32	30
109	300000000	t	2025-08-02 07:42:23.646139+00	2025-08-04 15:26:05.207713+00	32	31
110	20000000000	t	2025-08-02 07:42:24.068278+00	2025-08-04 15:26:05.403346+00	32	32
\.


--
-- Data for Name: base_questionnaire_answers; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.base_questionnaire_answers (_id, answer, "createdAt", dataseries_id, "questionnaireItems_id") FROM stdin;
1	300,000,000,000	2025-07-19 10:13:24.23465+00	30	1
2	30000	2025-07-19 10:13:24.473485+00	30	2
3	20000	2025-07-19 10:13:24.654817+00	30	3
7	32000000	2025-07-19 10:13:47.272382+00	30	7
5	23,000,000,000	2025-07-19 10:13:46.952466+00	30	5
8	200000	2025-07-19 10:13:47.422474+00	30	8
6	120000000	2025-07-19 10:13:47.122744+00	30	6
4	3000	2025-07-19 10:13:46.801778+00	30	4
9	1	2025-07-20 16:15:26.801314+00	30	13
10	1	2025-07-20 16:15:26.904128+00	30	9
11	1	2025-07-20 16:15:27.011784+00	30	10
12	1	2025-07-20 16:15:27.108625+00	30	11
13	1	2025-07-20 16:15:27.208621+00	30	12
14	1	2025-07-20 16:15:27.308694+00	30	14
15	1	2025-07-20 16:15:27.409842+00	30	15
16	1	2025-07-20 16:15:27.506141+00	30	16
17	2	2025-07-20 16:15:27.603376+00	30	17
18	2	2025-07-20 16:15:27.69878+00	30	18
19	2	2025-07-20 16:15:27.795281+00	30	19
20	2	2025-07-20 16:15:27.897018+00	30	20
21	1	2025-07-20 16:15:28.004798+00	30	21
22	1	2025-07-20 16:15:28.106319+00	30	22
23	1	2025-07-20 16:15:28.208995+00	30	23
24	1	2025-07-20 16:15:28.303705+00	30	24
25	1	2025-07-20 16:15:28.402926+00	30	25
\.


--
-- Data for Name: base_questionnaireitems; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.base_questionnaireitems (_id, "QuestionID", "indexEn", "indexFa", "questionEn", "questionFa", "questionType", step, dependency, questionnaire_id, "questionInsideEn", "questionInsideFa", "questionHelpEn", "questionHelpFa", "textRadioEn", "textRadioFa", "topTextEn", "topTextFa", "questionNumber", "position", "answerType") FROM stdin;
4	QA.09	\N	تعداد مراجعه کننده AP در	4. How many people actually visited you in AP past days? (Regardless of whether they purchased from you or not?)	۴. در عمل در AP روز گذشته چند نفر به شما مراجعه کرده اند؟ (اعم از اینکه از شما خرید کرده اند یا خیر؟)	input	2	\N	1	people	نفر	\N	\N	\N	\N	\N	\N	4	4	0
6	QA.10	\N	تعداد فروش کل در AP	6. How many products or services did you sell in AP past days?	۶. تعداد محصولات یا خدمات فروخته شده شما در AP روز گذشته چقدر بوده است؟	input	2	\N	1	number	تعداد	\N	\N	\N	\N	\N	\N	6	6	0
8	QA.06	Total customer (ATF- 1)	تعداد کل مشتریان(جدید و قدیمی) در (AP-1)	8. Before this time period (past AP past days), what was the total number of customers you had? (Customers are people who have made a definite purchase from you)	۸. قبل از این بازه زمانی (AP روز گذشته) تعداد کل مشتریان شما چند نفر بوده اند؟(منظور از مشتریان افرادی است که از شما خریدِ قطعی انجام داده اند)	input	2	\N	1	people	نفر	\N	\N	\N	\N	\N	\N	8	8	0
3	QA.03	Customer Target (ATF)	پیش بینی تعداد فروش در AP	3. How many people did you predict would buy your products or services in yesterday's AP?	۳. پیش بینی می کردید در AP روز گذشته، چند نفر از محصولات یا خدمات شما خرید کنند؟	input	1	\N	1	people	نفر	\N	\N	\N	\N	\N	\N	3	3	0
5	QA.04	Total Sales (ATF)	مبلغ فروش کل در AP	5. What was the total amount of sales of your products/services in AP past days?	۵. کل مبلغ فروش محصولات/خدمات شما در AP روز گذشته چقدر بوده است؟	input	2	\N	1	$	ریال	\N	\N	\N	\N	\N	\N	5	5	currency
7	QA.05	Total Customer (ATF)	تعداد کل مشتریان (جدید و قدیمی) در AP	7. How many of you made a definite purchase on Ap yesterday?	۷.  در AP روز گذشته چند نفر از شما خرید قطعی داشته اند؟	input	2	\N	1	people	نفر	\N	\N	\N	\N	\N	\N	7	7	0
12	QB.04	Press Media cost (AP)	هزینه تبلیغات در Press Media AP	How much did it cost to advertise your products or services through magazines, newspapers, news agencies or classified ads (Press media) in the past  Ap days?	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق مجلات، روزنامه ها، خبرگزاری ها یا آگهی های طبقه بندی شده (Press media) چقدر بوده است؟	input	1	43	2	$	ریال	\N	\N	I have advertised in magazines, newspapers, or news agencies, or I have written books or articles to promote my business.	من در مجلات روزنامه ها یا خبرگزاری ها تبلیغ کرده ام و یا کتاب یا مقاله در راستای تبلیغ کسب و کارم نوشته ام	\N	\N	5	9	currency
13	QB.05	TVC cost (AP)	هزینه تبلیغات AP در TVC	How much did it cost to advertise your products or services via television, satellite, or satellite networks (TVC) in the past AP days?	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق تلویزیون، ماهواره و یا شبکه های ماهواره ای (TVC) چقدر بوده است؟	input	1	44	2	$	ریال	\N	\N	I have advertised on satellite television or satellite channels (TVC)	من در تلویزیون ماهواره یا شبکه های ماهواره ای (TVC) تبلیغ کرده ام	\N	\N	6	11	currency
15	QB.07	Public Relationship cost (AP)	هزینه تبلیغات PR در AP	In the past Ap days, how much did it cost to advertise your products or services through public relations and its activities?	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق روابط عمومی و فعالیت های آن چقدر بوده است؟	input	1	46	2	$	ریال	\N	\N	I have promoted through public relations (PR) campaigns.	من از طریق کمپین های روابط عمومی (PR) تبلیغ کرده ام	\N	\N	8	15	currency
14	QB.06	Radio- RC cost (AP)	هزینه تبلیغات Radio/RC در AP	How much did it cost to advertise your products or services via radio (Radio/RC) in the past Ap days?	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق رادیو (Radio/RC) چقدر بوده است؟	input	1	45	2	$	ریال	\N	\N	I have advertised on the radio (Radio, RC).	من در رادیو (ًRadio,RC) تبلیغ کرده ام	\N	\N	7	13	currency
10	QB.02	Google Ads cost (AP)	هزینه تبلیغات در google Ads AP	How much did you spend on advertising your products or services through Google Ads in the past Ap days?	در Ap روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق تبلیغات گوگل  (Google Ads) چقدر بوده است؟	input	1	41	2	$	ریال	\N	\N	Google Ads	Google Ads	\N	\N	3	5	currency
9	QB.01	Web pages cost (AP)	هزینه تبلیغات در web page AP	How much did it cost to advertise your products or services through other websites (Web Pages) in AP yesterday?	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق وب سایت های دیگر (Web Pages) چقدر بوده است؟	input	1	40	2	$	ریال	\N	\N	I have advertised on other websites (other than my organization's website).	من در وب سایت های دیگر (به غیر از وب سایت سازمانم) تبلیغ کرده ام.	1.In the past AP days, where have you advertised?	۱. در AP روز گذشته، در کدامیک از فضاهای زیر تبلیغ کرده اید؟	3	3	currency
17	QB.09	Outdoor Media cost (AP)	هزینه تبلیغات Outdoor Media در AP	In the past AP days, how much did it cost to advertise your products or services through advertising campaigns on billboards, urban television, or urban spaces (Outdoor Media)?	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق کمپین های تبلیغاتی روی بیلبوردها و تلویزیون شهری و یا فضاهای شهری (Outdoor Media) چقدر بوده است؟	input	1	48	2	$	ریال	\N	\N	I have done advertising campaigns on billboards and urban spaces.	کمپین های تبلیغاتی روی بیلبوردها و فضاهای شهری انجام داده ام	\N	\N	10	19	currency
18	QB.10	Events cost (AP)	هزینه تبلیغات Events در AP	How much did you spend on attending events and gatherings in the past AP days?	در AP روز گذشته برای حضور در رویدادها (Events) و گردهمایی ها چقدر هزینه کرده اید؟	input	1	49	2	$	ریال	\N	\N	I have organized events and held gatherings.	من رویدادهایی ترتیب داده ام و گردهمایی هایی برگزار کرده ام	\N	\N	11	21	currency
22	QB.14	Sampling cost (AP)	هزینه تبلیغات Sampling در AP	In the pas AP days, how much did it cost to advertise your products or services through sampling activities and providing free samples?	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق فعالیتهای سمپلینگ (Sampling) و ارائه نمونه رایگان چقدر بوده است؟	currency	1	53	2	$	ریال	\N	\N	I have introduced and promoted my products and services through sampling activities.	محصولات و خدمات خود را بوسیله فعالیت های سمپلینگ معرفی و تبلیغ کرده ام	\N	\N	15	29	0
20	QB.12	Training & Seminars (BTL) cost (AP)	هزینه تبلیغات BTL در AP	In AP yesterday, how much did it cost to hold your training workshops to promote your products and services? (Training/ Seminars / BTL)	در AP روز گذشته هزینه برگزاری کارگاههای آموزشی شما به منظور تبلیغات محصولات و خدماتتان چقدر بوده است؟ (Training/ Seminars / BTL)	input	1	51	2	$	ریال	\N	\N	I have held workshops to introduce my products and services.	برای معرفی محصولات و خدماتم کارگاه های آموزشی برگزار کرده ام	\N	\N	13	25	currency
25	QB.17	ETC Ads cost (AP)	تبلیغات ETC Ads در AP	In the past Ap days, how much did you spend on advertising your products or services through other means not mentioned in the previous questions?	در Ap روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طرق دیگر که در پرسش های پیشین از آنها نام برده نشده، چقدر بوده است؟	input	1	56	2	$	ریال	\N	\N	I have introduced my products or services in other ways (other than those mentioned above).	از طرق دیگری (به غیر از مواردی که در بالا عنوان شد) به معرفی محصولات و یا خدماتِ خود پرداخته ام	\N	\N	18	35	currency
23	QB.15	Indoor Media cost (AP)	هزینه تبلیغات indoor Media در AP	How much did you spend on advertising through your organization's or store's space (Indoor Media) in the past AP days?	در AP روز گذشته برای تبلیغ از طریق فضای سازمان یا فروشگاه (Indoor Media) چقدر هزینه کرده اید؟	input	1	54	2	$	ریال	\N	\N	I have advertised in my organization or store.	در فضای سازمان و یا فروشگاهم تبلیغ کرده ام	\N	\N	16	31	currency
16	QB.08	Promotional Items (AP)	هزینه تبلیغات Promotional Items در AP	How much did it cost to advertise your products or services through promotional items in the past AP days?	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق  هدایای تبلیغاتی(Promotional Items) چقدر بوده است؟	input	1	47	2	$	ریال	\N	\N	I have promoted through promotional giveaways.	من از طریق هدایای تبلیغاتی تبلیغ کرده ام	\N	\N	9	17	currency
19	QB.11	Sponsorship cost (AP)	هزینه تبلیغات Sponsorship در AP	How much did you spend on organizing or sponsoring conferences, seminars, or participating in them in the past AP days?	در AP روز گذشته برای برگزاری و یا اسپانسری کنفرانس ها سمینارها (Sponsorship) و یا شرکت در آنها چقدر هزینه کرده اید؟	currency	1	50	2	$	ریال	\N	\N	I have organized or sponsored conferences, conventions, and seminars, or introduced my products and services in them.	برگزار کننده یا اسپانسر کنفرانس ها، همایش ها و سمینارها بوده ام و یا در آنها محصولات و خدماتم را معرفی کرده ام	\N	\N	12	23	0
21	QB.13	Fairs cost (AP)	هزینه تبلیغات Fairs در AP	How much did you spend on attending fairs in the past AP days?	در AP روز گذشته برای شرکت در نمایشگاه (Fairs) چقدر هزینه کرده اید؟	input	1	52	2	$	ریال	\N	\N	I have participated in Fairs.	در نمایشگاه ها شرکت کرده ام	\N	\N	14	27	currency
24	QB.16	VOD cost (AP)	تبلیغات VOD در AP	In the past AP days, how much did it cost to advertise your products or services through home theater or Internet TV networks (VOD)?	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق سینما خانگی یا شبکه های تلویزیون اینترنتی (VOD) چقدر بوده است؟	input	1	55	2	$	ریال	\N	\N	I have advertised on television, home theater, or internet TV networks.	در تلویزیون و یا سینما خانگی یا شبکه های تلویزیون اینترنتی تبلیغ کرده ام	\N	\N	17	33	currency
1	QA.02	Sales Targeting	پیش بینی مبلغ فروش در AP	1. How much did you expect to sell in AP past days	۱. پیش بینی می کردید در AP روز گذشته از محصولات و یا خدمات خود، چقدر بفروشید؟	input	1	\N	1	$	ریال	At the beginning of the time period, how many Rials did you anticipate selling of your products or services?	در ابتدای دوره زمانی، پیش بینی می کردید چند ریال از محصولات و یا خدمات خود را بفروشید؟	\N	\N	\N	\N	1	1	currency
2	QA.08	Total Visiting Forecast (ATF)	پیش بینی تعداد فروش در AP	2. How many people did you predict would come to you in yesterday's AP (whether they bought from you or not)?	۲. پیش بینی می کردید در AP روز گذشته، چند نفر مراجعه کننده داشته باشید  (اعم از اینکه از شما بخرند یا نخرند )	input	1	\N	1	people	نفر	\N	\N	\N	\N	\N	\N	1	1	0
26	QB.18	Web content/ SEO (Outsourcing) cost (AP)	هزینه تولید محتوای وبسایت	2. What are the costs related to website content management and production and brand/organization SEO in the past AP days (which was done through outsourcing)?	۲. هزینه های مربوط به مدیریت و تولید محتوای وب سایت و SEO برند/ سازمان در AP روز گذشته (که از طریق برونسپاری انجام شده است) چقدر می باشد؟	input	2	\N	2	$	ریال	\N	\N	\N	\N	\N	\N	18	18	currency
27	QB.19	Social Media (Outsourcing) cost (AP)	هزینه تولید محتوای شبکه های اجتماعی	3. How much are the costs related to the Instagram page, YouTube, LinkedIn, Twitter, Telegram channel, and other social networks of the brand/organization that you own, in the past AP days (which was done through outsourcing)?	۳. هزینه های مربوط به صفحه اینستاگرام ، یوتیوب، آپارات، لینکدین، توئیتر،کانال تلگرامی و سایر شبکه های اجتماعی برند/ سازمان که مالکِ آن هستید، در AP روز گذشته (که از طریق برونسپاری انجام شده است) چقدر می باشد ؟	input	2	\N	2	$	ریال	\N	\N	\N	\N	\N	\N	19	19	currency
28	QB.20	CSR cost (AP)	هزینه CSR در AP	4. What has been your brand's CSR-related spending in the past AP days?	۴. هزینه های مرتبط با مسئولیت اجتماعی (CSR) برندِ شما در AP روز گذشته چقدر بوده است؟	input	2	\N	2	$	ریال	\N	\N	\N	\N	\N	\N	20	20	currency
29	QB.21	Market research cost (AP)	هزینه تحقیقات بازار در AP	5. What have been the costs of market research and competitor monitoring for the brand in the past AP days?	۵.   هزینه های تحقیقات بازار و پایش رقبای برند در AP روز گذشته چقدر بوده است؟	input	2	\N	2	$	ریال	\N	\N	\N	\N	\N	\N	21	21	currency
30	QB.22	\N	هزینه توانمند سازی برند سازی بازاریابی و فروش و تبلیغات	6. How much training, design, or consulting activities have you had in the field of sales, marketing, advertising, and branding in the past AP days?	۶. فعالیت های آموزش، طراحی و یا مشاوره در حوزه \tفروش، بازاریابی، تبلیغات و برندسازی شما در AP روز گذشته چقدر بوده است؟	input	2	\N	2	$	ریال	Costs related to branding, advertising, marketing, sales consultants, or training courses you have provided for marketing and sales unit personnel are also included in this section.	هزینه های مربوط به مشاوران برندسازی، تبلیغات، بازاریابی، فروش و یا دوره های آموزشی که برای پرسنل واحدهای بازاریابی و فروش گذاشته اید نیز در این قسمت می گنجد	\N	\N	\N	\N	22	22	currency
31	QB.23	Promotion cost (AP)	هزینه تخفیف و پروموشن در AP	7. What was the cost of your marketing and promotional discount activities in the past AP days?	۷. هزینه های فعالیت های تخفیفاتِ بازاریابی و پروموشن شما در AP روز گذشته چقدر بوده است؟	input	2	\N	2	$	ریال	This cost includes volume or seasonal discounts you give to your customers.	این هزینه شامل تخفیفات حجمی و یا فصلی است که به مشتریان خود می دهید	\N	\N	\N	\N	23	23	currency
32	QB.24	Sales Force (HR) cost (AP)	\N	8. What was the total cost of salaries, insurance, and taxes for your sales, marketing, branding, and advertising department personnel in the past AP days?	۸. کل هزینه های مربوط به حقوق و دستمزد، بیمه و مالیاتِ پرسنل دپارتمان فروش، بازاریابی، برندسازی و تبلیغات شما در AP روز گذشته چقدر بوده است؟	input	2	\N	2	$	ریال	\N	\N	\N	\N	\N	\N	24	24	currency
59	QB.28	Number of sales staffs in store (ATF)	\N	How many sales staff have there been in your domestic stores in the past AP days?	تعداد پرسنل فروشنده در فروشگاه های داخل کشورِ شما در مدت AP روز گذشته چند نفر بوده است؟	input	1	1	3	people	نفر	\N	\N	\N	\N	\N	\N	4	4	number
60	QB.30	Sales force expenses in stores (ATF)	\N	How much did your store/stores cost to rent in the country in the past AP yesterday?	هزینه اجاره فروشگاه / فروشگاه های شما در داخلِ کشور در AP روز گذشته چقدر بوده است؟	input	1	1	3	$	ریال	\N	\N	\N	\N	\N	\N	6	6	currency
43	\N	\N	\N	1. Do you have a store/stores in your own country?	۱. آیا شما در کشور خود فروشگاه فیزیکی دارید	header	1	\N	3	\N	\N	\N	\N	\N	\N	\N	\N	1	1	yesno
58	QC.08	\N	\N	8. In which of the following ways do your customers communicate with you?	۸. از کدام شیوه های زیر، مشتریانتان با شما ارتباط برقرار می کنند؟	header	8	\N	5	\N	\N	\N	\N	\N	\N	\N	\N	8	8	simple
33	QB.26	Number of store	\N	How many stores do you have in your country?	چند فروشگاه در کشور خود دارید؟	input	1	1	3	number	تعداد	You can own the store or rent it. In this section, select Yes if you sell your products in a store that you own. Virtual platforms or shopping sites do not fall into this category.	شما می توانید مالک فروشگاه باشید و یا آنرا اجاره کرده باشید. در این بخش، اگر محصولاتِ خود را در فروشگاهی که متعلق به شماست به فروش می رسانید، گزینه بله را انتخاب کنید. پلتفرم های مجازی و یا سایت های فروشگاهی جزو این دسته محصوب نمی شوند	\N	\N	1. Do you have a store/stores in your country?	۱. آیا فروشگاه فیزیکی در داخل کشور دارید؟	2	2	number
44	Qb.27	\N	\N	What is the total area of your stores in the country?	مساحت کل فروشگاههای شما در کشور چقدر است؟	input	1	1	3	number	تعداد	\N	\N	\N	\N	\N	\N	3	3	number
52	QC.02	\N	\N	2. How many new people did you meet in the past SP days and have you entered into initial sales negotiations and conversations with during this same period of time?	۲. با چند نفر از افراد جدیدی که در SP روز گذشته با آنها آشنا شده اید، در همین بازه زمانی، وارد مذاکره و گفتگوهای اولیه فروش شده اید	input	2	\N	5	people	نفر	\N	\N	\N	\N	\N	\N	2	2	number
46	QD.02	\N	\N	What percentage of these negotiations do you think will result in a final sale?	فکر می کنید چند درصد از این مذاکرات به فروش نهایی می رسند؟	input	1	1	4	percent	درصد	\N	\N	\N	\N	\N	\N	2	2	percent
48	QD.04	\N	\N	\N	با چند درصد از ظرفیتِ تحویلِ خود مشغول به فعالیت هستید؟	input	1	3	4	percent	درصد	\N	\N	\N	\N	\N	\N	4	4	percent
47	QD.03	\N	\N	2. Is your product/service delivery capacity much greater than what is currently being implemented?	۲. آیا ظرفیتِ تحویلِ کالا/خدماتِ شما، بسیار بیشتر از آنچه هست، که در حالِ حاضر اجرایی می شود؟	header	1	\N	4	\N	\N	\N	\N	\N	\N	\N	\N	3	3	yesno
50	QD.07	\N	\N	4. How much did your research and development (R&D) and innovation activities cost in the past AP days?	۴. هزینه فعالیت های تحقیق و توسعه (R&D) و نوآوری شما در  AP گذشته چقدر بوده است؟	input	2	\N	4	$	ریال	\N	\N	\N	\N	\N	\N	6	6	currency
49	QD.06	\N	\N	3. How much should your sales amount in Dollar be in the past SP days to break even (not make a loss)?	۳. میزان ریالیِ فروشِ شما در SP روز گذشته چقدر باید باشد تا به نقطه سر به سر رسیده باشید (ضرر نکرده باشید)	input	2	\N	4	$	ریال	This amount is the amount of sales that covers your organization's expenses in a sales period. At this level of sales, you neither make a profit nor a loss.	این مبلغ، میزان فروشی است که در یک دوره فروش، هزینه های سازمانِ شما را تامین می کند. در این میزان از فروش، شما نه سود می کنید و نه ضرر	\N	\N	\N	\N	5	5	currency
51	QC.01	\N	\N	1. How many new people did you meet in the past SP days?	۱. تعداد افراد جدیدی که در SP روز گذشته با شما آشنا شده اند چند نفر است؟	input	1	\N	5	people	نفر	\N	\N	\N	\N	\N	\N	1	1	number
55	QC.05	\N	\N	5. Of all the new people you entered into sales negotiations with in the past SP days, how many of them have reserved their purchase and given you a deposit or advance payment, or have made a definitive purchase during this time period?	۵. از تمامی افراد جدیدی که در SP روز گذشته با آنها وارد مذاکره فروش شده اید، چند نفر در این بازه زمانی، خرید خود را رزرو کرده و به شما بیعانه و یا پیش پرداخت داده اند و یا خرید قطعی کرده اند؟	input	5	\N	5	people	نفر	\N	\N	\N	\N	\N	\N	5	5	number
54	QC.04	\N	\N	4. How many new people you have engaged in sales negotiations with in the past SP days who have come close to making a purchase have backed out of the deal at the last minute?	۴. چند نفر از افراد جدیدی که در SP روز گذشته با آنها وارد مذاکره فروش شده اید و تا پای خرید آمده اند، در آخرین لحظات، از خرید منصرف شده اند و مذاکره را ترک کرده اند؟	input	4	\N	5	people	نفر	Please note that some of these people may come back to you in the near or distant future and purchase goods or services from you.	توجه داشته باشید، ممکن است برخی از این افراد در آینده ای دور و یا نزدیک بازهم به شما مراجعه کنند و از شما کالا و یا خدمت تهیه نمایند	\N	\N	\N	\N	4	4	number
56	QC.06	\N	\N	6. How many of your new applicants or customers in the SP days were referred to you by other customers or previous customers?	۶. چند نفر از متقاضیان و یا مشتریانِ جدیدِ شما در SP روز گذشته، توسط دیگر مشتریانتان و یا مشتریان قبلی به شما معرفی شدند؟	input	6	\N	5	people	نفر	\N	\N	\N	\N	\N	\N	6	6	number
143	QE.15	\N	\N	16. When a customer contacts you, what is the average response time for your sales force to respond to their request?	۱۶. هنگامی که یک مشتری با شما ارتباط برقرار می کند، متوسط زمانِ پاسخگویی نیروهای فروش به تقاضای ایشان چقدر است؟	input	6	\N	6	Time	مدت زمان	\N	برای مثال ۳۰ دقیقه - یک ساعت- یک روز - یک هفته	\N	\N	\N	\N	16	16	text
57	QC.07	\N	\N	7. What percentage of customers you have negotiated with in the past SP days, but your negotiations did not result in a purchase, do you think will buy from you in the future?	۷. احتمال می دهید چند درصد از مشتریانی که در SP روز گذشته با آنها مذاکره کرده اید، اما مذاکراتِ شما به خرید نرسیده است، در آینده از شما خرید کنند؟	input	7	\N	5	percent	درصد	\N	\N	\N	\N	\N	\N	7	7	percent
62	QB.31	\N	\N	What was the current cost of your store(s) (excluding HR and rent) in the country in AP yesterday?	هزینه جاری فروشگاه/ فروشگاه های شما (غیر از هزینه مربوط به منابع انسانی و اجاره) در داخل کشور در AP روز گذشته چقدر بوده است؟	input	1	1	3	$	ریال	\N	\N	\N	\N	\N	\N	7	7	currency
61	QB.29	Number of sales staffs in store (ATF)	\N	How many sales staff have there been in your domestic stores in the past AP days?	هزینه منابع انسانی فروش در فروشگاه های داخل کشورِ شما در AP روز گذشته چقدر بوده است؟	input	1	1	3	$	ریال	\N	\N	\N	\N	\N	\N	5	5	currency
78	\N	\N	\N	I have participated in Fairs.	در نمایشگاه ها شرکت کرده ام	header	1	\N	2	\N	\N	\N	\N	\N	\N	\N	\N	52	26	checkbox
63	QB.31.b	Total Store sales (ATF)	\N	What was the total revenue you earned from stores within your country in the past AP days?	جمع درآمدی که از طریق فروشگاههای داخل کشورِ خود در AP روز گذشته بدست آوردید چقدر بوده است؟	input	1	1	3	$	ریال	\N	\N	\N	\N	\N	\N	8	8	currency
66	\N	\N	\N	I have advertised on other websites (other than my organization's website).	من در وب سایت های دیگر (به غیر از وب سایت سازمانم) تبلیغ کرده ام.	header	1	\N	2	\N	\N	\N	\N	\N	\N	\N	\N	40	2	checkbox
79	\N	\N	\N	I have introduced and promoted my products and services through sampling activities.	محصولات و خدمات خود را بوسیله فعالیت های سمپلینگ معرفی و تبلیغ کرده ام	header	1	\N	2	\N	\N	\N	\N	\N	\N	\N	\N	53	28	checkbox
67	\N	\N	\N	Google Ads	Google Ads	header	1	\N	2	\N	\N	\N	\N	\N	\N	\N	\N	41	4	checkbox
68	\N	\N	\N	I have advertised on other people's Facebook, Instagram or Telegram channels.	من در صفحات فیس بوک، اینستاگرام یا کانال های تلگرام دیگران تبلیغ کرده ام	header	1	\N	2	\N	\N	\N	\N	\N	\N	\N	\N	42	6	checkbox
69	\N	\N	\N	I have advertised in magazines, newspapers, or news agencies, or I have written books or articles to promote my business.	من در مجلات روزنامه ها یا خبرگزاری ها تبلیغ کرده ام و یا کتاب یا مقاله در راستای تبلیغ کسب و کارم نوشته ام	header	1	\N	2	\N	\N	\N	\N	\N	\N	\N	\N	43	8	checkbox
11	QB.03	Social Media cost (AP)	هزینه تبلیغات Social Media AP در	In the past AP days, how much did it cost to advertise your products or services through other people's social media networks that you don't own, such as Facebook pages, Instagram, or Telegram channels?	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق شبکه های اجتماعی دیگران(Social Media) که مالکِ آن نیستید، مانند صفحات فیس بوک، اینستاگرام یا کانال های تلگرام دیگران چقدر بوده است؟	input	1	42	2	$	ریال	\N	\N	I have advertised on other people's Facebook, Instagram or Telegram channels.	من در صفحات فیس بوک، اینستاگرام یا کانال های تلگرام دیگران تبلیغ کرده ام	\N	\N	4	7	currency
70	\N	\N	\N	I have advertised on satellite television or satellite channels (TVC)	من در تلویزیون ماهواره یا شبکه های ماهواره ای (TVC) تبلیغ کرده ام	header	1	\N	2	\N	\N	\N	\N	I have advertised on satellite television or satellite channels (TVC)	\N	\N	\N	44	10	checkbox
71	\N	\N	\N	I have advertised on the radio (Radio, RC).	من در رادیو (ًRadio,RC) تبلیغ کرده ام	header	1	\N	2	\N	\N	\N	\N	\N	\N	\N	\N	45	12	checkbox
72	\N	\N	\N	I have promoted through public relations (PR) campaigns.	من از طریق کمپین های روابط عمومی (PR) تبلیغ کرده ام	header	1	\N	2	\N	\N	\N	\N	\N	\N	\N	\N	46	14	checkbox
73	\N	\N	\N	I have promoted through promotional giveaways.	من از طریق هدایای تبلیغاتی تبلیغ کرده ام	header	1	\N	2	\N	\N	\N	\N	\N	\N	\N	\N	47	16	checkbox
74	\N	\N	\N	I have done advertising campaigns on billboards and urban spaces.	کمپین های تبلیغاتی روی بیلبوردها و فضاهای شهری انجام داده ام	header	1	\N	2	\N	\N	\N	\N	\N	\N	\N	\N	48	18	checkbox
75	\N	\N	\N	I have organized events and held gatherings.	من رویدادهایی ترتیب داده ام و گردهمایی هایی برگزار کرده ام	header	1	\N	2	\N	\N	\N	\N	\N	\N	\N	\N	49	20	checkbox
76	\N	\N	\N	I have organized or sponsored conferences, conventions, and seminars, or introduced my products and services in them.	برگزار کننده یا اسپانسر کنفرانس ها، همایش ها و سمینارها بوده ام و یا در آنها محصولات و خدماتم را معرفی کرده ام	header	1	\N	2	\N	\N	\N	\N	\N	\N	\N	\N	50	22	checkbox
77	\N	\N	\N	I have held workshops to introduce my products and services.	برای معرفی محصولات و خدماتم کارگاه های آموزشی برگزار کرده ام	header	1	\N	2	\N	\N	\N	\N	\N	\N	\N	\N	51	24	checkbox
80	\N	\N	\N	I have advertised in my organization or store.	در فضای سازمان و یا فروشگاهم تبلیغ کرده ام	header	1	\N	2	\N	\N	\N	\N	\N	\N	\N	\N	54	30	checkbox
81	\N	\N	\N	I have advertised on television, home theater, or internet TV networks.	در تلویزیون و یا سینما خانگی یا شبکه های تلویزیون اینترنتی تبلیغ کرده ام	header	1	\N	2	\N	\N	\N	\N	\N	\N	\N	\N	55	32	checkbox
82	\N	\N	\N	I have introduced my products or services in other ways (other than those mentioned above).	از طرق دیگری (به غیر از مواردی که در بالا عنوان شد) به معرفی محصولات و یا خدماتِ خود پرداخته ام	header	1	\N	2	\N	\N	\N	\N	\N	\N	\N	\N	56	34	checkbox
65	\N	\N	\N	2. In the past AP days, in which of the following spaces have you advertised?	۱. در AP روز گذشته، در کدامیک از فضاهای زیر تبلیغ کرده اید؟	header	1	\N	2	\N	\N	\N	\N	\N	\N	\N	\N	1	1	simple
64	\N	\N	\N	2. Do you have a store/stores in abroad?	۲. آیا شما در خارج از کشور فروشگاه فیزیکی دارید	header	1	\N	3	\N	\N	\N	\N	\N	\N	\N	\N	9	9	yesno
83	QB.26a	\N	\N	How many store(s) do you have in abroad?	چند فروشگاه در خارج از کشور دارید؟	input	1	9	3	\N	\N	\N	\N	\N	\N	\N	\N	10	10	\N
84	QB.27a	\N	\N	What is the total area of your stores abroad?	مساحت کل فروشگاههای شما در خارج از کشور چقدر است؟	input	1	9	3	meter	متر	\N	\N	\N	\N	\N	\N	11	11	meter
85	QB.28a	\N	\N	How many sales staff have you had in your overseas stores in the past AP days?	تعداد پرسنل فروشنده در فروشگاه های خارج کشورِ شما در مدت AP روز گذشته چند نفر بوده است؟	input	1	9	3	people	نفر	\N	\N	\N	\N	\N	\N	12	12	number
86	QB.29a	\N	\N	What has been the cost of sales human resources in your overseas stores over the past 90 days?	هزینه منابع انسانی فروش در فروشگاه های خارج کشورِ شما در AP روز گذشته چقدر بوده است؟	input	1	9	3	$	ریال	\N	\N	\N	\N	\N	\N	13	13	currency
87	QB.30a	\N	\N	What has been the rental cost of your store/stores abroad in the last AP days?	هزینه اجاره فروشگاه / فروشگاه های شما در خارج کشور در AP روز گذشته چقدر بوده است؟	input	1	9	3	$	ریال	\N	\N	\N	\N	\N	\N	14	14	currency
88	QB.31a	\N	\N	What has been the running cost of your store(s) (excluding HR and rent) abroad in the past AP days?	هزینه جاری فروشگاه/ فروشگاه های شما (غیر از هزینه مربوط به منابع انسانی و اجاره) در خارج کشور در AP روز گذشته چقدر بوده است؟	input	1	9	3	$	ریال	\N	\N	\N	\N	\N	\N	15	15	currency
89	QB.31c	\N	\N	What was the total revenue you earned from your overseas stores in the past AP days?	جمع درآمدی که از طریق فروشگاههای خارج کشورِ خود در AP روز گذشته بدست آوردید چقدر بوده است؟	input	1	9	3	$	ریال	\N	\N	\N	\N	\N	\N	16	16	currency
91	QB.33	\N	\N	How many permanent exhibitions do you have in your country?	چند نمایشگاه دائمی در کشور خود دارید؟	input	2	17	3	number	تعداد	\N	\N	\N	\N	\N	\N	18	18	number
92	QB.34	\N	\N	What is the total area of your permanent exhibitions in the country?	مساحت کل نمایشگاههای دائمی شما در کشور چقدر است؟	input	2	17	3	meter	متر	\N	\N	\N	\N	\N	\N	19	19	number
93	QB.35	\N	\N	How many sales and marketing personnel have you had in your permanent exhibitions in the country in the past AP days?	در AP روز گذشته در نمایشگاه های دائمی خود در داخل کشور، چند پرسنل فروش و بازاریابی داشته اید؟	input	2	17	3	people	نفر	\N	\N	\N	\N	\N	\N	20	20	number
94	QB.36	\N	\N	What was the cost of human resources selling, marketing, or presenting your products/services at your permanent exhibitions within the country in the Past AP days?	هزینه منابع انسانی فروش، بازاریابی و یا پرزنت کننده محصولات/ خدمات شما در نمایشگاه های دائمی تان در داخلِ کشور، در AP روز گذشته چقدر بوده است؟	input	1	17	3	$	ریال	\N	\N	\N	\N	\N	\N	21	21	currency
95	QB.37	\N	\N	How much has it cost to rent your permanent exhibition abroad in the past AP days?	هزینه اجاره نمایشگاه دائمی شما در خارج از کشور، در AP روز گذشته چقدر بوده است؟	input	2	17	3	$	ریال	\N	\N	\N	\N	\N	\N	22	22	currency
96	QB.38	\N	\N	What have been the running costs of your permanent exhibition (excluding human resources and rental costs) in the country in the past AP days?	هزینه های جاری نمایشگاه دائمیِ شما(غیر از هزینه مربوط به منابع انسانی و اجاره) در داخلِ کشور، در AP روز گذشته چقدر بوده است؟	input	2	17	3	$	ریال	\N	\N	\N	\N	\N	\N	23	23	currency
97	QB.38b	\N	\N	What was the total income you earned from permanent exhibitions in your country in the past Ap days?	جمع درآمدی که از طریق نمایشگاه های دائمی داخل کشورِ خود در AP روز گذشته بدست آوردید چقدر بوده است؟	input	2	17	3	$	ریال	\N	\N	\N	\N	\N	\N	24	24	currency
98	\N	\N	\N	4. Do you have a permanent exhibition to sell products in abroad?	۴. آیا نمایشگاه دائمی برای فروش محصولات در خارج از کشور خود دارید؟	header	2	\N	3	\N	\N	\N	\N	\N	\N	\N	\N	25	25	yesno
90	QB.32	\N	\N	3. Do you have a permanent exhibition to sell your products in your country?	۳. آیا نمایشگاه دائمی برای فروش محصولات خود در کشور دارید؟	header	2	\N	3	\N	\N	\N	\N	\N	\N	\N	\N	17	17	yesno
99	QB.34a	\N	\N	How many meters is the total space of your permanent exhibitions abroad?	کل فضای نمایشگاه های دائمی شما در خارج از کشور چند متر است؟	input	2	25	3	meter	متر	\N	\N	\N	\N	\N	\N	26	26	number
100	QB.35a	\N	\N	How many sales and marketing personnel have you had at your permanent exhibitions abroad in the past AP days?	در مدت AP روز گذشته، در نمایشگاه های دائمی خود در خارج از کشور، چند پرسنل فروش و بازاریابی داشته اید؟	input	2	25	3	people	نفر	\N	\N	\N	\N	\N	\N	27	27	number
101	QB.36a	\N	\N	What was the cost of human resources selling, marketing, or presenting your products/services at your permanent exhibitions abroad in the past APdays?	هزینه منابع انسانی فروش، بازاریابی و یا پرزنت کننده محصولات/ خدمات شما در نمایشگاه های دائمی تان در خارج از کشور در AP روز گذشته چقدر بوده است؟	input	2	25	3	$	ریال	\N	\N	\N	\N	\N	\N	28	28	currency
102	QB.37a	\N	\N	How much has it cost to rent your permanent exhibition abroad in the past APdays?	هزینه اجاره نمایشگاه دائمی شما در خارج از کشور، در AP روز گذشته چقدر بوده است؟	input	2	25	3	$	ریال	\N	\N	\N	\N	\N	\N	29	29	currency
103	QB.38a	\N	\N	What were the running costs of your permanent exhibition abroad (excluding human resources and rental costs) in the past AP days	هزینه های جاری نمایشگاه دائمیِ شما در خارج از کشور(غیر از هزینه مربوط به منابع انسانی و اجاره) در AP روز گذشته چقدر بوده است؟	input	2	25	3	$	ریال	\N	\N	\N	\N	\N	\N	30	30	currency
104	QB.38c	\N	\N	What was the total income you earned from permanent exhibitions abroad in the past AP years?	جمع درآمدی که از طریق نمایشگاه های دائمی خارج کشورِ خود در AP گذشته بدست آوردید چقدر بوده است؟	input	2	25	3	$	ریال	\N	\N	\N	\N	\N	\N	31	31	currency
105	QB.39	\N	\N	5. Do you have provincial offices or branches (non-stores) across the country?	۵. آیا شما دارای دفاتر استانی و یا شعب (غیر فروشگاهی) در سراسر کشور هستید؟	header	3	\N	3	\N	\N	\N	\N	\N	\N	\N	\N	32	32	yesno
106	QB.40	\N	\N	How many provincial offices or branches have you had across the country in the past AP years?	در بازه زمانی AP گذشته، چند دفتر استانی و یا شعبه در سراسر کشور داشته اید؟	input	3	32	3	number	تعداد	\N	\N	\N	\N	\N	\N	33	33	number
107	QB.41	\N	\N	What is the total area of your provincial offices or branches across the country?	مجموع متراژ دفاتر استانی و یا شعب شما در سراسر کشور چقدر است؟	input	3	32	3	meter	متر	\N	\N	\N	\N	\N	\N	34	34	number
108	QB.42	\N	\N	What was the total number of marketing and sales personnel in these offices in the past AP days?	مجموع پرسنل بازاریابی و فروش در این دفاتر در AP روز گذشته چقدر بوده است؟	input	3	32	3	people	نفر	\N	\N	\N	\N	\N	\N	35	35	number
109	QB.43	\N	\N	What was the cost of sales and marketing human resources in your provincial offices or branches in the past APdays?	هزینه منابع انسانی فروش و بازاریابی در دفاتر استانی و یا شعب شما در مدت AP روز گذشته چقدر بوده است؟	input	3	32	3	$	ریال	\N	\N	\N	\N	\N	\N	36	36	currency
110	QB.37	\N	\N	How much has your provincial office rental cost been in the past AP days?	هزینه اجاره دفاترِ استانی شما در AP روز گذشته چقدر بوده است؟	input	3	32	3	$	ریال	\N	\N	\N	\N	\N	\N	44	44	currency
111	ْQB.45	\N	\N	What have been the running costs of these offices (excluding human resources and rent) over the past AP days?	هزینه های جاری این دفاتر،(غیر از هزینه مربوط به منابع انسانی و اجاره)در AP روز گذشته چقدر بوده است؟	input	3	32	3	$	ریال	\N	\N	\N	\N	\N	\N	38	38	currency
115	\N	\N	\N	7. Do you have a sales representative (exclusive and non-exclusive) abroad?	۷. آیا دارای نماینده فروش (انحصاری و غیرانحصاری) در خارج از کشور هستید؟	header	4	\N	3	\N	\N	\N	\N	\N	\N	\N	\N	42	42	yesno
113	QB.47	\N	\N	How many sales representatives do you have within the country?	در داخلِ کشور، چند نماینده فروش دارید؟	input	4	39	3	$	نفر	\N	\N	\N	\N	\N	\N	40	40	number
114	QB.48	\N	\N	What was the total revenue you earned through your domestic sales representatives in the past AP days?	جمع درآمدی که از طریق نمایندگی های فروشِ خود در داخل کشور در AP روز گذشته بدست آوردید چقدر بوده است؟	input	4	39	3	$	ریال	\N	\N	\N	\N	\N	\N	41	41	currency
112	QB.46	\N	\N	6.Do you have a sales representative (exclusive or non-exclusive) within your country?	۶.آیا دارای نماینده فروش (انحصاری و غیرانحصاری) در داخل کشور هستید؟	header	4	\N	3	\N	\N	\N	\N	\N	\N	\N	\N	39	39	yesno
45	QD.01	\N	\N	1. Are there a large number of sales negotiations going on simultaneously in your organization that have not yet reached the point of purchase or the end of the negotiation?	۱. آیا در سازمانِ شما همزمان با هم شمارِ زیادی از مذاکراتِ فروش در جریان است که هنوز به نقطه خرید و یا پایان مذاکره نرسیده است؟	header	1	\N	4	\N	\N	\N	\N	\N	\N	\N	\N	1	1	yesno
116	QB.48	\N	\N	How many sales representatives do you have abroad?	در خارج از کشور، چند نماینده فروش دارید؟	input	4	42	3	number	تعداد	\N	\N	\N	\N	\N	\N	43	43	number
118	QB.50	\N	\N	What was the total revenue you earned through your sales representatives abroad in the past AP days?	جمع درآمدی که از طریق نمایندگی های فروشِ خود در خارج کشور در AP روز گذشته بدست آوردید چقدر بوده است؟	input	4	42	3	$	ریال	\N	\N	\N	\N	\N	\N	44	44	currency
123	QC.09.a	\N	\N	Our customers send us emails.	مشتریانمان برای ما ایمیل ارسال می کنند	header	8	\N	5	\N	\N	\N	\N	\N	\N	\N	\N	9	9	checkbox
117	QB.51	\N	\N	8. Do you have online shop?	۸. آیا دارای فروشگاه مجازی هستید؟	header	5	\N	3	\N	\N	\N	\N	\N	\N	\N	\N	45	45	yesno
119	QB.52	No. of employees for your online shop	\N	How many staff members work on your online store?	تعداد پرسنلی که بر روی فروشگاه مجازی شما کار می کنند چند نفر است؟	input	5	45	3	people	نفر	\N	\N	\N	\N	\N	\N	46	46	number
120	QB.53	\N	\N	What was the cost of human resources for sales, marketing, or sales support of your products/services in your online store in the past 90 days?	هزینه منابع انسانیِ فروش، بازاریابی و یا پشتیبانِ فروشِ محصولات / خدمات شما در فروشگاه مجازیتان در AP روز گذشته چقدر بوده است؟	input	5	45	3	$	ریال	\N	\N	\N	\N	\N	\N	47	47	currency
121	QB.54	\N	\N	How much have you spent on human resources in the past AP days, either through outsourcing or through a project to improve sales or service delivery for your online store?	هزینه منابع انسانی که به صورت برون سپاری و یا پروژه ای در راستای فروش و یا ارائه بهترِ خدماتِ فروشگاه مجازی، در AP روز گذشته داشته اید چقدر بوده است؟	input	5	45	3	$	ریال	\N	\N	\N	\N	\N	\N	48	48	currency
122	QB.55	\N	\N	What was the total revenue you earned in the past AP days through your virtual store?	جمع درآمدی که در AP روز گذشته از طریق فروشگاه مجازیتان بدست آوردید چقدر بوده است؟	input	5	45	3	$	ریال	\N	\N	\N	\N	\N	\N	49	49	currency
124	QC.09.a.1	\N	\N	How many people have asked about your business in the past SP days	تعداد افرادی که از این طریق از کلیتِ کسب و کار شما پرسیده اند در  SP روز گذشته چند نفر بوده است؟	input	8	9	5	people	نفر	\N	\N	\N	\N	\N	\N	10	10	number
126	QC.12.a.1	\N	\N	Of all the people you negotiated with in the past SP days through this communication channel, how many made a purchase?	از کل افرادی که در SP روز گذشته از طریق این کانالِ ارتباطی با آنها مذاکره داشته اید، چند نفر خرید کرده اند؟	input	8	9	5	people	نفر	\N	\N	\N	\N	\N	\N	13	13	number
125	QC.10.a.1	\N	\N	How many people have asked about your business in the past SP days?	تعداد افرادی که از این طریق دقیقاً در مورد کالا و یا خدماتِ شما پرسیده اند در SP روز گذشته چند نفر بوده است؟	input	8	9	5	people	نفر	\N	\N	\N	\N	\N	\N	11	11	number
127	QC.11.a.1	\N	\N	Of all the people you negotiated with in the past SP days through this communication channel, how many made a purchase?	از کل افرادی که در SP روز گذشته از طریق این کانالِ ارتباطی با آنها مذاکره داشته اید، چند نفر خرید کرده اند؟	input	8	9	5	people	نفر	\N	\N	\N	\N	\N	\N	12	12	number
131	QE.04	\N	\N	How many customers did you have in the previous sales period? (Each of your sales periods is 30 days)	۴. تعداد مشتریانِ شما در دوره قبلیِ فروش چند نفر بوده است (هر دوره فروشِ شما SP روزه است)	input	2	\N	6	people	نفر	\N	\N	\N	\N	\N	\N	4	4	number
134	QE.06	\N	\N	In the past SP days, how many of your customers have given you specific positive feedback?	۷. در SP روز گذشته، چند نفر از مشتریانتان به شما بازخوردِ مثبتِ مشخص داده اند؟	input	3	\N	6	people	نفر	\N	\N	\N	\N	\N	\N	6	6	number
136	QE.09	\N	\N	In the past SP days, how many of your past customers have requested to purchase another product (different from what they previously purchased from you)?	۹. در SP روز گذشته، چه تعداد از مشتریانِ سابقِ شما، درخواست خرید کالایی دیگر (متفاوت از آنچه قبلًا از شما تهیه کرده بودند) را داشته اند؟	input	4	\N	6	people	نفر	\N	\N	\N	\N	\N	\N	9	9	number
135	QE.08	\N	\N	In the past 30 days, how many of your past customers have asked to repurchase the same product/service they previously received? Have your customers given you specific positive feedback?	۸. در SP روز گذشته، چه تعداد از مشتریانِ سابقِ شما، درخواستِ خریدِ مجددِ همان کالا / خدمتی که سابقاً دریافت کرده بودند، داشته اند	input	4	\N	6	people	نفر	\N	\N	\N	\N	\N	\N	8	8	number
133	QE.06	\N	\N	How many customers or people who have purchased from you have given you negative feedback or expressed dissatisfaction and complained in the past SP days?	۶. چه تعداد از مشتریان و یا افرادی که از شما خرید انجام داده اند، در SP روز گذشته به شما بازخورد منفی داده اند و یا ابراز نارضایتی کرده و شکایت داشته اند؟	input	3	\N	6	people	نفر	\N	\N	\N	\N	\N	\N	6	6	number
132	QE.05	\N	\N	Review the past SP days. How many customers have you had in this time period?	۵. بازه زمانی SP روزِ گذشته را بررسی کنید. در این بازه زمانی چند مشتری داشته اید؟	input	2	\N	6	people	نفر	Customers are people who have made a definitive purchase, made an advance payment, or signed a contract, whether they are an old customer who has renewed their purchase from you or a new customer who has purchased from you for the first time during this sales period.	مشتریان افرادی هستند که خریدِ قطعی انجام داده اند، یا پیش پرداخت داده اند و یا قرارداد بسته اند، چه مشتری قدیمی که از شما خرید مجدد کرده است و چه مشتری جدیدی که در این دوره فروش برای نخستین بار از شما خرید کرده است	\N	\N	\N	\N	5	5	number
130	QE.03	\N	\N	\N	۳. هزینه محصولاتِ مرجوعی و یا قراردادهای ملُغی شده در بازه زمانی SP روز گذشته چقدر بوده است؟	input	1	\N	6	$	ریال	\N	\N	\N	\N	\N	\N	3	3	currency
129	QE.02	\N	\N	\N	۲. از میان افرادی که در SP روز گذشته به آنها کالا/ خدمات خود را فروخته اید، چند نفر کالا و خدماتی که خریده اند را پس داده و درخواست کالا و خدماتی دیگر از شما داشته اند؟	input	1	\N	6	people	نفر	\N	\N	\N	\N	\N	\N	2	2	number
128	QE.01	\N	\N	\N	۱. از میان افرادی که در SP روز گذشته به آنها کالا/ خدمات خود را فروخته اید، چند نفر از خریدِ خود منصرف شده اند و کالا/خدمات معامله شده را به شما برگردانده اند؟	input	1	\N	6	people	نفر	\N	\N	\N	\N	\N	\N	1	1	number
140	QE.14	\N	\N	\N	۱۳. درآمد حاصل از این مشتریان جدید در SP روز گذشته چقدر بوده است؟	input	5	\N	6	$	ریال	\N	\N	\N	\N	\N	\N	13	13	currency
137	QE.11	\N	\N	11. Your product/service sales period is SP days. How many sales did you make during the previous similar period (before the current sales period)?	۱۱. بازه زمانی فروش محصولات/ خدماتِ شما SP روزه است. در بازه زمانی مشابه قبلی (قبل از بازه زمانی فروش حالِ حاضر) تعداد فروشِ محصولات/ خدمات شما چقدر بوده است؟	input	5	\N	6	people	نفر	\N	\N	\N	\N	\N	\N	11	11	number
138	QE.10	\N	\N	How many former customers have you lost in the past SP days?	۱۰. در SP روز گذشته، چه تعداد از مشتریان سابقِ خود را از دست داده اید؟	input	4	\N	6	people	نفر	\N	\N	\N	\N	\N	\N	10	10	number
139	QE.12	\N	\N	12. How many of your products and services did you sell in the previous similar time period (before the current sales period)?	۱۲. در بازه زمانی مشابه قبلی (قبل از بازه زمانی فروش حالِ حاضر) چند ریال از محصولات و خدماتِ خود را فروخته اید؟	input	5	\N	6	$	ریال	\N	\N	\N	\N	\N	\N	12	12	currency
141	QE.19	\N	\N	14. Your sales period for your products/services is 30 days. How much revenue did you generate from new customers during the same period (before the current sales period)?	۱۴. بازه زمانی فروش محصولات/ خدماتِ شما 30 روزه است. در بازه زمانی مشابه قبلی(قبل از بازه زمانی فروش حالِ حاضر) درآمد حاصل از مشتریانِ جدید شما چقدر بوده است؟	input	5	\N	6	$	ریال	\N	\N	\N	\N	\N	\N	14	14	currency
142	QE.16	\N	\N	15. What is the total amount of your sales invoices in the past SP days?	۱۵. جمع مبلغ فاکتورهای فروشِ شما در SP روز گذشته چقدر بوده است؟	input	5	\N	6	$	ریال	This amount includes all your confirmed sales, both new customers and customers you already have who have bought from you again	ین مبلغ شامل تمامی مواردِ فروشِ قطعی شما می باشد چه مشتریانِ جدید و چه مشتریانی که از قبل داشته اید و دوباره از شما خرید کرده اند	\N	\N	\N	\N	15	15	currency
144	QE.17	\N	\N	17. How many times, on average, has each customer purchased from you in the pasrt SPdays?	۱۷. در SP روز گذشته، بطور متوسط، هر مشتری از شما چند مرتبه خرید کرده است؟	input	6	\N	6	number	تعداد	\N	\N	\N	\N	\N	\N	17	17	number
145	QE.18	\N	\N	18. How many times, on average, has each customer purchased from you in the past AP days?	۱۸. در AP روز گذشته، بطور متوسط، هر مشتری از شما چند مرتبه خرید کرده است؟	input	6	\N	6	number	تعداد	\N	\N	\N	\N	\N	\N	18	18	number
53	QC.03	\N	\N	3. How many of the new people you engaged in sales with at SP yesterday (whether they bought from you or not) went on to purchase your product/service?	۳. چند نفر از افراد جدیدی که در SP روز گذشته با آنها واردِ مذاکره فروش شده اید (اعم از اینکه از شما خرید کرده باشند یا اینکه از شما خرید نکرده باشند) تا پای خریدِ کالا/ خدماتِ شما پیش رفته اند؟	input	3	\N	5	people	نفر	Note that some of these people may not have bought from you yet, but are likely to buy from you in the future.	توجه کنید که برخی از این افراد ممکن است هنوز از شما خرید نکرده باشند، اما احتمال دارد در آینده از شما خرید کنند	\N	\N	\N	\N	3	3	number
\.


--
-- Data for Name: base_questionoverview; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.base_questionoverview (_id, "QA03", "QA02", "QA06", "QA05", "QA04", "createdAt", dataseries_id, "percentComplete", "QA10", "QA08", "QA09") FROM stdin;
2	3	30000000000	120	1	200000000000	2025-03-03 12:14:22.593644+00	3	100	\N	\N	\N
3	30	4000000000	100	10	3000000000	2025-03-03 13:15:54.401556+00	4	100	\N	\N	\N
5	100	500000000	95	75	350000000	2025-03-04 12:17:21.170263+00	5	100	\N	\N	\N
6	1	1	1	1	1	2025-05-03 18:43:15.07793+00	9	100	\N	\N	\N
7	30	500000000	120	90	5000000000	2025-05-12 12:34:35.949112+00	10	100	120	100	\N
9	0	100	\N	\N	\N	2025-05-25 13:57:11.156103+00	12	42	0	\N	\N
4	20	1200000000	120	10	320000000	2025-03-04 09:23:00.547319+00	\N	50	\N	\N	\N
1	30	3000000000	50	31	3500000000	2025-02-20 10:18:30.563031+00	\N	100	\N	\N	\N
8	0	0	0	0	0	2025-05-13 15:39:10.306594+00	\N	100	0	0	0
10	0	10	0	0	10	2025-07-06 14:17:50.863587+00	27	100	0	0	0
11	90000	3000000000000	32000000	100000	2000000000000	2025-07-15 12:06:30.90539+00	29	100	200000	100000	78000
12	150000	7000000000	5000000	100000	6000000000	2025-07-15 12:21:47.054713+00	30	100	600000	200000	300000
\.


--
-- Data for Name: base_questionsalesprocess; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.base_questionsalesprocess (_id, "QC07", "QC08", "QC09_other", "QC10_other", "QC11_other", "QC12_other", "QC09_virtualMessenger", "QC10_virtualMessenger", "QC11_virtualMessenger", "QC12_virtualMessenger", "QC09_tel", "QC10_tel", "QC11_tel", "QC12_tel", "QC09_sms", "QC10_sms", "QC11_sms", "QC12_sms", "QC09_siteForm", "QC10_siteForm", "QC11_siteForm", "QC12_siteForm", "QC09_socialMedia", "QC10_socialMedia", "QC11_socialMedia", "QC12_socialMedia", "QC09_inperson", "QC10_inperson", "QC11_inperson", "QC12_inperson", "QC09_email", "QC10_email", "QC11_email", "QC12_email", "createdAt", dataseries_id, "QC08_email", "QC08_virtualMessenger", "QC08_inperson", "QC08_other", "QC08_siteForm", "QC08_sms", "QC08_socialMedia", "QC08_tel", "QC01", "QC02", "QC03", "QC04", "QC05", "QC06", "percentComplete") FROM stdin;
7	1	\N	0	0	0	0	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	2025-07-06 14:23:00.080119+00	27	f	f	f	t	f	f	f	f	2	1	1	1	1	1	100
2	6	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	2025-03-03 12:31:37.32844+00	3	f	f	f	f	f	f	f	f	12	8	4	1	3	7	100
8	20	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	2025-07-15 12:12:42.258608+00	29	f	f	f	f	f	f	f	f	10000	10000	9000	1000	100	8000	100
9	20	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	2025-07-15 12:26:49.178248+00	30	f	f	f	f	f	f	f	f	7000	6500	6000	200	100	5000	100
4	65	\N	500	500	400	150	\N	\N	\N	\N	75	75	70	50	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	2025-03-04 13:09:47.102306+00	5	f	f	f	t	f	f	f	t	30	30	30	25	5	20	100
1	50	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	2025-02-20 10:22:14.16646+00	\N	f	f	f	f	f	f	f	f	40	30	20	5	7	20	100
3	16	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	2025-03-04 09:25:45.407245+00	\N	f	f	f	f	f	f	f	f	30	20	10	2	2	15	100
5	0	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	2025-05-03 18:58:32.065469+00	\N	f	f	f	f	f	f	f	f	0	0	0	0	0	0	0
6	2	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	2025-05-27 11:18:42.4015+00	\N	f	f	f	f	f	f	f	f	10	10	15	4	6	2	100
\.


--
-- Data for Name: base_questionsystemcapacity; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.base_questionsystemcapacity (_id, "QD01", "QD02", "QD03", "QD04", "QD05", "percentComplete", "createdAt", dataseries_id, "QD06") FROM stdin;
2	بلی	30	بلی	90	[]	100	2025-03-03 12:25:31.527305+00	3	0
4	خیر	\N	بلی	60	[" تامین مالی و سرمایه گذاری"]	100	2025-03-04 13:00:00.632271+00	5	0
5	بلی	125	بلی		[]	60	2025-05-03 18:45:08.360907+00	9	0
1	بلی	70	بلی	80	[]	100	2025-02-20 10:21:55.206461+00	\N	0
3	بلی	30	بلی	80	[]	100	2025-03-04 09:25:26.606878+00	\N	0
7	بلی	50	بلی		[]	60	2025-05-03 18:54:54.383249+00	\N	0
8	خیر		خیر	0	["هزینه های سربار"," تولید و عملیات "," منابع و مواد اولیه (تامین و ذخیره سازی) ","منابع انسانی ستادی"]	75	2025-05-27 10:47:08.455501+00	\N	0
6	بلی				\N	20	2025-05-03 18:46:59.778499+00	\N	0
9	خیر		خیر	0	["وصول مطالبات"]	100	2025-07-06 14:21:05.060918+00	27	10
10	بلی	90	بلی	90	[]	100	2025-07-15 12:12:06.24292+00	29	30000000000000
11	بلی	95	بلی	95	[]	100	2025-07-15 12:26:23.223491+00	30	7000000000
\.


--
-- Data for Name: base_report; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.base_report (_id, name, "createdAt", creator_id, file) FROM stdin;
4	report-2025-06-03-13-17	2025-06-03 09:47:07.112538+00	\N	\N
5	report-2025-06-03-20-10	2025-06-03 16:40:37.990666+00	\N	\N
6	report-2025-07-06-18-04	2025-07-06 14:34:59.464934+00	\N	\N
7	report-2025-07-15-16-00	2025-07-15 12:30:29.943877+00	\N	\N
\.


--
-- Data for Name: base_report_dataseries; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.base_report_dataseries (id, report_id, dataseries_id) FROM stdin;
2	4	5
3	6	27
4	7	29
5	7	30
\.


--
-- Data for Name: base_reportsection; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.base_reportsection (_id, title, top_text, bottom_text, image, "createdAt", report_id) FROM stdin;
\.


--
-- Data for Name: base_requestdemo; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.base_requestdemo (_id, "firstName", "lastName", email, phone, country, "comanyName", "desc", "createdAt") FROM stdin;
1	زهره	شنگی	zshangi@gmail.com	09121539183	ایران	تست		2025-04-26 08:11:34.217127+00
2	زهره	شنگی	zshangi@gmail.com	09121539183	ایران	تست		2025-04-26 08:11:36.176217+00
3	زهره	شنگی	zshangi@gmail.com	09121539183	ایران	تست		2025-04-26 08:11:37.448525+00
\.


--
-- Data for Name: base_userprofile; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.base_userprofile (id, verification_code, code_expires_at, user_id, guide_shown, "Mobile", address, city, country, education, "firstName", image, "jobPosition", "lastName", organization, "postBox", "professionalBio", resume, "workPhone", "guideAnalysis_shown", login_method, "exampleChart_shown", have_subscription, "percentComplete", "guideBrands_shown") FROM stdin;
38	\N	2025-06-10 13:24:14+00	41	t	\N	\N	\N	\N	\N	\N		\N	\N	\N	\N			\N	f	email	f	t	0	t
4	772331	2025-03-04 10:29:05.894417+00	6	t	۰۹۰۳۱۲۲۲۱۲۳	نیاوران - خیابان زینعلی - کوچه هفتم - پلاک ۱۰ واحد ۱	تهران	iran	dr	نیما	https://lh3.googleusercontent.com/a-/ALV-UjVbwevFGSfTL6vj9HKtfeOAMdup0IvUTQUxJirScm_5MwtrltCR=s96-c	مدیرعامل	قبایی	آکادمی برند ایران	\N	\N	\N	\N	t	google	t	f	69	t
37	\N	\N	40	t	۰۹۱۲۱۵۳۹۱۸۳	 دفتر مرکزی : خیابان ولیعصر، ضلع شمالی پارک ساعی، خیابان ساعی یکم، پلاک ۱	تهران	iran	MBA	احمد	data:image/avif;base64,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	مدیرعامل	حسینی	\N	\N			\N	t	email	f	t	61	t
34	\N	\N	37	f	\N	\N	\N	\N	\N	\N	https://lh3.googleusercontent.com/a-/ALV-UjVbpEsKkSc8ls0ROpAcyvW7HHI3q78fgXTBbSVS3BHFy_h6=s96-c	\N	\N	\N	\N	\N	\N	\N	f	google	f	f	0	f
35	\N	\N	38	f	\N	\N	\N	\N	\N	\N	https://lh3.googleusercontent.com/a-/ALV-UjWgAX8ayIHaj_hpgm3tdLUieqgxZCs76GzEZv9ueg0z070CWA=s96-c	\N	\N	\N	\N	\N	\N	\N	f	google	f	f	0	f
45	\N	\N	48	f	\N	\N	\N	\N	\N	\N	https://lh3.googleusercontent.com/a-/ALV-UjWxFt128Nn7QUpptbU0JeTKGbKTLH8G0scNjd2b2b87ErrJNCg=s96-c	\N	\N	\N	\N	\N	\N	\N	f	google	f	f	0	f
\.


--
-- Data for Name: dashboardContent_category; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public."dashboardContent_category" (_id, name_en, name_fa) FROM stdin;
1	Support	پشتیبانی
\.


--
-- Data for Name: dashboardContent_content; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public."dashboardContent_content" (_id, content_en, content_fa, created_at, "subMenu_id") FROM stdin;
2	<p>To use the Platform, the Customer must create an account. Access to the Account is only possible using the Customer&rsquo;s personal username and password (entered at the time of registration). You are responsible for maintaining the confidentiality of the login details for any use of your Account.</p>\r\n\r\n<p>By creating an Account and subscribing to MetrixZ:</p>\r\n\r\n<p>1. We reserve the right to refuse your subscription or cancel or terminate your Subscription for any reason, in particular if you have breached the Agreement previously signed by you at the time of registration on the Platform.</p>\r\n\r\n<p>2. When registering on the Platform, you will set up an Account and select a Subscription Plan. You also declare that:<br />\r\n&nbsp; &nbsp; 2.1- You are an adult and are purchasing the Services of the Platform for purposes directly related to your business or profession.<br />\r\n&nbsp; &nbsp; 2.2- You will provide, maintain and update your personal information and business information in this dashboard so that it is always up-to-date, complete and accurate and you agree that if any information you have entered is not up-to-date or is not true or distorted, you will be responsible for any discrepancies in the answers and analyses and errors in the reports.&nbsp;<br />\r\n&nbsp; &nbsp; 2.3- You accept and comply with the Terms of Service as well as the Privacy Policy and the rules of the MetrixZ dashboard.&nbsp;<br />\r\n&nbsp; &nbsp; 2.4- You are obliged to comply with all applicable laws, including local laws and laws relating to the use of electronic communications, the protection of personal data and the recording of communications.&nbsp;<br />\r\n&nbsp; &nbsp; 2.5- By using the MetrixZ dashboard, you allow us to use your name and logo in promotional materials and on Platformation and MetrixZ websites for marketing purposes (without payment of any money).<br />\r\n&nbsp; &nbsp; 2.6- You agree that letters, reports and notices related to MetrixZ, including information regarding changes to the Terms of Service, changes to business or contact information, termination of the Agreement, invoices and other accounting documents, will be sent to you by electronic means of communication, in particular through the Account Panel or to the email address assigned to the Account.<br />\r\n3. Full access to all parts of the Platform is granted immediately after payment of your subscription fee in accordance with the selected subscription plan.<br />\r\n4. Please be very careful in choosing your subscription plan as it will not be possible to transfer or change the plan you have purchased.<br />\r\n5. All links and hyperlinks to third-party services or websites contained on our website or dashboard are provided for your convenience only. We do not control or endorse any content or information placed on third-party websites.</p>	<p>برای استفاده از این پلتفرم، مشتری می بایست یک حساب کاربری ایجاد کند. دسترسی به حساب کاربری فقط با استفاده از نام و کلمه عبور شخصی مشتری (که در زمان عضویت وارد کرده است) امکان&zwnj;پذیر است. شما مسئول حفظ محرمانگی جزئیات ورود برای هرگونه استفاده از حساب کاربری خود هستید.<br />\r\n<br />\r\nبا ساخت اکانت و عضویت شما در MetrixZ:</p>\r\n\r\n<p>۱.&nbsp;ما حق رد اشتراک شما و یا کنسل کردن و یا ملغی نمودنِ اشتراکتان را به هر دلیلی، به ویژه اگر توافق&zwnj;نامه ای که قبلاً و در زمان ثبت نام در این پلتفرم امضا نمودید را نقض کرده باشید، برای خود محفوظ می&zwnj;داریم.<br />\r\n۲.&nbsp;&nbsp;هنگام ثبت&zwnj;نام در این پلتفرم، شما یک حساب کاربری تنظیم خواهید کرد و یک طرح اشتراک را انتخاب می&zwnj;کنید. شما همچنین اعلام می نمائید که:<br />\r\n&nbsp; &nbsp; &nbsp;۲-۱- یک فرد بالغ هستید و خدماتِ این پلتفرم را برای اهدافی که مستقیماً مربوط به کسب و کار یا حرفه شما است، خریداری می&zwnj;کنید.<br />\r\n&nbsp; &nbsp; &nbsp;۲-۲- شما اطلاعات شخصی و اطلاعاتِ مربوط به کسب و کار خود را در این داشبورد، ارائه، نگهداری و به &zwnj;روزرسانی خواهید کرد تا این اطلاعات همواره به&zwnj;روز، کامل و دقیق باشند و می پذیرید که درصورت به روز نبودن و یا واقعی نبودن و یا مخدوش بودنِ هرگونه اطلاعاتی که وارد کرده اید، مسئولیت مغایرت پاسخ ها و تحلیل ها و اشتباه بودنِ گزارش ها با شماست.<br />\r\n&nbsp; &nbsp; &nbsp;۲-۳- شما شرایط خدمات و همچنین سیاست حفظ حریم خصوصی و قوانینِ داشبورد MetrixZ را پذیرفته اید و آنرا رعایت می کنید.<br />\r\n&nbsp; &nbsp; &nbsp;۲-۴-&nbsp; شما موظف به رعایت تمام قوانین مربوط به خود، از جمله قوانین محلی و قوانین مربوط به استفاده از وسایل ارتباطی الکترونیکی، حفاظت از داده&zwnj;های شخصی و ثبت ارتباطات هستید.<br />\r\n&nbsp; &nbsp; &nbsp;۲-۵- شما با استفاده از داشبورد MetrixZ ، به ما اجازه می دهید که از نام و لوگوی شما در مطالب تبلیغاتی و در وب&zwnj;سایت&zwnj;های متعلق به Platformation و MetrixZ برای اهداف بازاریابی (بدون پرداخت هیچ گونه پولی)، استفاده کنیم.<br />\r\n&nbsp; &nbsp; &nbsp;۲-۶- شما می پذیرید که نامه ها و گزارش ها و اطلاعیه های مربوط به MetrixZ، از جمله اطلاعات مربوط به تغییرات در شرایط ارائه خدمات، تغییرات در اطلاعات تجاری یا تماس، فسخ توافق&zwnj;نامه، فاکتورها و سایر اسناد حسابداری از طریق وسایل ارتباطی الکترونیکی، به ویژه از طریق پنل حساب یا به آدرس ایمیل اختصاص داده شده به حساب، برای شما ارسال شود.<br />\r\n۳. دسترسی کامل به تمام بخش های این پلتفرم، بلافاصله پس از پرداخت هزینه اشتراک شما مطابق با طرح اشتراک انتخابی، اعطا می&zwnj;شود.<br />\r\n۴. در انتخاب طرح اشتراک خود بسیار دقت کنید زیرا امکان جابه جا کردن و یا تعویض طرحی که خرید کرده اید وجود نخواهد داشت<br />\r\n۵. تمامی لینک ها و پیوندها به سرویس&zwnj;ها یا وب&zwnj;سایت&zwnj;های شخص ثالث که در وب&zwnj;سایت&zwnj; و یا داشبورد ما وجود دارند، تنها برای راحتی شما قرار داده شده&zwnj;اند. ما هیچ گونه مطالب یا اطلاعاتی را که در وب&zwnj;سایت&zwnj;های شخص ثالث قرار داده شده است را، کنترل و یا تأیید نمی&zwnj;کنیم.</p>	2025-07-14 14:20:58.868239+00	2
3	<p>1. The services of this dashboard are provided primarily on a prepaid basis and in accordance with the pricing.<br />\r\n2. All service fees are based on the subscription plan you choose, we do not charge you any additional fees for providing services included in the plan you have purchased. A description of the subscription plans and the unique features of each is available in the &quot;Subscription&quot; menu.<br />\r\n3. You can upgrade your previous subscription plan at any time and purchase a new subscription plan. If there is any remaining time left on the plan you have previously purchased, by purchasing a new plan, the previous period will not be added to the new plan and the dashboard usage period will be according to the plan you have purchased. However, if there are any reports or consultations left from the previous plan, they will be added to the new plan (this is if a new subscription plan is purchased while a plan is active)<br />\r\n4. If your current subscription plan has expired, you will no longer be able to request reports or use a consultation session. Even if there are any remaining reports or consultation sessions from the previous plan.<br />\r\n5. After the subscription period ends, you will only be able to access the information you have previously entered in the dashboard or the reports you have already received. Entering new data or changing existing business data and information (information in the analysis menu) will only be available if your subscription plan is active.<br />\r\n6. We reserve the right to change our subscription fees and the provision of our services at any time, including changing from a free service to a paid service and charging for services that were previously provided free of charge.<br />\r\n7. All invoices to be paid will be adjusted taking into account VAT.<br />\r\n8. If your business information is complete, an invoice will be issued to you immediately after paying the subscription fee and will be visible in the &quot;Subscription&quot; section. If your organization information is incomplete, you will have only 7 days to complete your organization information and receive an official invoice.<br />\r\n9. Once any amount has been paid, it will not be possible to return that amount. Even if you do not use the features of this dashboard, the amount paid will not be returned to you.</p>	<p>۱. خدمات این داشبورد، اساساً به صورت پیش&zwnj;پرداخت و مطابق با قیمت&zwnj;گذاری ارائه می&zwnj;شوند.<br />\r\n۲. تمام هزینه&zwnj;های خدمات، طبق طرح اشتراکی است که انتخاب می کنید، ما هزینه دیگری بابت ارائه خدمات موجود در طرحی که خریداری کرده اید را از شما دریافت نمی کنیم. شرح طرح&zwnj;های اشتراک و ویژگی&zwnj;های منحصر به فرد هر کدام در منوی &quot;اشتراک&quot; موجود است.<br />\r\n۳. شما می توانید در هر زمان، طرح &nbsp;اشتراکِ قبلی خود را ارتقا داده و طرح اشتراکِ جدیدی را خریداری کنید. اگر از مدت زمانِ طرحی که قبلاً خریداری کرده اید چیزی باقی مانده باشد، با خرید طرح جدید، مدت زمان قبلی به طرح جدید اضافه نخواهد شد و مهلت استفاده از داشبورد، مطابق طرحی که جدید خریداری کرده اید خواهد بود. اما اگر از طرح قبلی، گزارش و یا جلسه مشاوره ای باقی مانده باشد، به طرح جدید اضافه خواهد شد (این در صورتی است که در زمان فعال بودن یک طرح، طرح اشتراک جدیدی خریداری شود)<br />\r\n۴. اگر طرح اشتراک فعلی شما پایان یافته باشد، دیگر قادر نخواهید بود درخواست دریافت گزارش و یا استفاده از جلسه مشاوره داشته باشید. حتی اگر از تعداد گزارشاتِ موجود در طرح قبلی و یا جلساتِ مشاوره آن چیزی باقی مانده باشد.<br />\r\n۵. پس از پایان زمان اشتراک، تنها قادر خواهید بود به اطلاعاتی که قبلاً در داشبورد وارد کرده اید و یا گزارش هایی که قبلاً دریافت نموده اید دسترسی داشته باشید. ثبت داده های جدید و یا تغییر در داده ها و اطلاعاتِ موجود مربوط به کسب و کار (اطلاعات موجود در منوی آنالیز) تنها در صورتی در دسترس خواهند بود که طرح اشتراک شما فعال باشد.<br />\r\n۶. ما حق تغییر هزینه&zwnj;های اشتراک و ارائه خدماتِ خود را در هر زمان، از جمله تغییر از یک سرویس رایگان به یک سرویس پولی و دریافت هزینه برای خدماتی که قبلاً رایگان ارائه می&zwnj;شدند، برای خود محفوظ می&zwnj;داریم.<br />\r\n&nbsp;۷. تمامی فاکتورهایی که می بایست پرداخت گردد با در نظر گرفتن مالیات ارزش افزوده تنظیم خواهند شد.<br />\r\n۸. اگر اطلاعات مربوط به کسب و کارِ شما تکمیل باشد، بلافاصله پس از پرداخت وجه اشتراک، فاکتور آن برای شما صادر می گردد و در قسمت &quot;اشتراک&quot; قابل رویت خواهد بود. در صورت ناقص بودن اطلاعات مربوط به سازمانِ شما، تنها 7 روز برای تکمیل اطلاعات سازمان و دریافت فاکتور رسمی مهلت خواهید داشت.<br />\r\n۹. پس از پرداخت هر گونه مبلغ، امکان بازگرداندن آن مبلغ وجود نخواهد داشت. حتی اگر شما از امکانات این داشبورد استفاده نکنید هم مبلغ پرداخت شده به شما عودت داده نخواهد شد.<br />\r\n&nbsp;</p>	2025-07-14 14:29:15.284888+00	3
4	<p>If you need to receive more reports or use more in-person or online private consultation sessions while your subscription is still active (you have an active subscription plan), you can go to the <a href="https://dashboard.metrixz.com/pricing"><strong><span style="color:#8e54e9">subscriptions</span></strong></a> menu and select the &ldquo;<strong>Additional Report</strong>&rdquo; or &ldquo;<strong>Additional Consultation</strong>&rdquo; option. Then, set the number of consultation sessions or reports you want to add to your current and active plan. After paying for it, the dedicated reports or consultations will be added to your active plan.<br />\r\nPlease note that the use of reports or consultations that you purchase separately from your current plan is only possible during the plan period. In other words, if the duration of your subscription plan expires, you will no longer be able to use the reports or consultation sessions that you have purchased in addition.</p>	<p>اگر در زمانی که هنوز اشتراک شما فعال است (طرح اشتراک فعالی دارید) نیاز دارید گزارش های بیشتری دریافت کنید و یا از جلسات مشاوره اختصاصی حضوری و یا آنلاینِ بیشتری استفاده نمائید، می توانید با مراجعه به منوی <a href="https://dashboard.metrixz.com/pricing"><strong><span style="color:#8e54e9">اشتراک ها</span></strong></a>، گزینه &ldquo;<strong>گزارش اضافه</strong>&rdquo; و یا &ldquo;<strong>مشاوره اضافه</strong>&rdquo; را انتخاب نمائید. سپس تعداد جلسات مشاوره و یا تعداد گزارش هایی که می خواهید به طرح فعلی و فعالِ شما اضافه گردد را تنظیم کنید. پس از پرداختِ مبلغِ آن، گزارش ها و یا مشاوره های اختصاصی، به طرح فعال شما اضافه خواهند شد.<br />\r\nدقت کنید که استفاده از گزارش ها و یا مشاوره هایی که جدا از طرح فعلی خود خریداری می کنید، تنها در بازه زمانی طرح ممکن است. بعبارتی دیگر اگر مدت زمان طرحِ اشتراک شما به اتمام برسد، دیگر قادر نخواهید بود از گزارش ها و یا جلسات مشاوره ای که اضافه تر خرید کرده اید استفاده کنید.<br />\r\n&nbsp;</p>	2025-07-14 14:57:52.113876+00	4
5	<p>. Our services begin on the date of purchase by the customer.<br />\r\n. If you have purchased a new subscription or have an active subscription, you cannot cancel it or change your subscription and get a refund<br />\r\n. If you do not renew your subscription or do not have an active subscription on this platform, your information and data will remain on the dashboard for only 60 days. This information includes information about your business/brand, data you have entered and reports you have received.<br />\r\n. We will not charge any fees for maintaining your data and information during these 60 days.<br />\r\n. During these 60 days, you will not be able to add businesses, enter new information or change your previous data and information.<br />\r\n.If the user purchases a new plan or renews their previous plan before the 60-day period ends, their account will be automatically unblocked.<br />\r\n. After the 60-day period for renewing the subscription or purchasing a new subscription has expired, your data and information will be automatically deleted and you agree to waive any right to object in this regard.</p>\r\n\r\n<p>We may limit or terminate the customer&#39;s access to the platform whenever we feel that the customer has done one of the following:<br />\r\n&nbsp; &nbsp;1. The customer has failed to pay their subscription fee to MetrixZ,<br />\r\n&nbsp; &nbsp;2. The customer or any other person responsible for the use of the platform by the customer violates the rules for the use of trademarks and other intellectual property of us or other companies<br />\r\n&nbsp; &nbsp;3. The customer intends to copy our platform<br />\r\n&nbsp; &nbsp;4. The customer makes their subscription available to many people<br />\r\n&nbsp; 5. The customer&#39;s contact information is incorrect, unreliable or fraudulent or does not update their contact information<br />\r\n&nbsp; 6. The Customer pays for the Services with a payment instrument that it is not authorized to use</p>\r\n\r\n<p>We reserve the right to terminate this Agreement with the Customer and the use of our Services at any time, without cause, with immediate effect and without incurring any liability in this regard.</p>	<p><strong>.</strong> ارائه خدماتِ ما، از تاریخ خرید اشتراک توسط مشتری آغاز می&zwnj;شود.<br />\r\n<strong>.&nbsp;</strong>در صورتی که اشتراک جدیدی خریده باشید و یا اشتراکِ فعالی داشته باشید، نمی توانید آنرا لغو کنید و یا اشتراک خود را تغییر دهید و وجه پرداخت شده را بازپس گیرید<br />\r\n<strong>.&nbsp;</strong>اگر شما اشتراک خود را تمدید نکنید و یا اشتراک فعالی در این پلتفرم نداشته باشید، اطلاعات و داده های شما تنها به مدت 60 روز در داشبورد باقی خواهند ماند. این اطلاعات شامل اطلاعات مربوط به کسب و کار/ برند، داده هایی که وارد کرده اید و گزارش هایی که دریافت نموده اید می باشد.<br />\r\n<strong>.&nbsp;</strong>ما هیچ هزینه&zwnj;ای را برای نگهداری داده ها و اطلاعات شما در مدت این 60 روز دریافت نخواهیم کرد.<br />\r\n<strong>.&nbsp;</strong>در مدت این 60 روز شما قادر به اضافه کردن کسب و کار، وارد کردن اطلاعات جدید و یا تغییر در داده ها و اطلاعات قبلی خود نخواهید بود.<br />\r\n<strong>.&nbsp;</strong>اگر قبل از اتمام مهلت 60 روزه، کاربر طرح جدیدی را خرید کند و یا طرح قبلی خود را تمدید نماید، حساب کاربری ایشان به طور خودکار رفع مسدودیت خواهد شد.<br />\r\n<strong>.&nbsp;</strong>پس از سپری شدن مهلت 60 روزه برای تمدید اشتراک و یا خرید اشتراک جدید، داده ها و اطلاعات شما بطور اتوماتیک حذف خواهند شد و شما می پذیرید که حق هرگونه اعتراض در این خصوص را از خود صلب می کنید.<br />\r\n<br />\r\nما هر زمان که احساس کنیم مشتری یکی از موارد زیر را انجام داده است، می توانیم دسترسی ایشان را به پلتفرم محدود و یا قطع کنیم :<br />\r\n&nbsp; &nbsp; ۱. مشتری در پرداخت وجه اشتراک خود به MetrixZ قصور داشته باشد،<br />\r\n&nbsp; &nbsp; ۲. مشتری و یا هر شخص دیگری که از سوی مشتری مسئول استفاده از این پلتفرم است، قوانین استفاده از علائم تجاری و سایر مالکیت&zwnj;های معنوی ما و یا سایر شرکت های دیگر را نقض کند<br />\r\n&nbsp; &nbsp; ۳. مشتری از پلتفرم ما قصد کپی برداری داشته باشد<br />\r\n&nbsp; &nbsp; ۴. مشتری اشتراک خود را در اختیار افراد زیادی قراردهد<br />\r\n&nbsp; &nbsp; ۵. اطلاعات تماس مشتری نادرست، غیرقابل اعتماد یا جعلی باشد و یا اطلاعات تماس خود را به روز رسانی نکند<br />\r\n&nbsp; &nbsp; ۶. مشتری هزینه خدمات را با ابزار پرداختی پرداخت کند که حق استفاده از آن را ندارد<br />\r\n<br />\r\nما حق فسخ این توافق&zwnj;نامه با مشتری و استفاده از خدماتمان را در هر زمان و بدون دلیل موجه، به صورت فوری و بدون پذیرفتن هیچ گونه مسئولیتی در این زمینه برای خود محفوظ می&zwnj;داریم.</p>	2025-07-14 15:00:59.046024+00	5
6	<p>The MetrixZ team, backed by 26 years of specialized consulting and training activities in the fields of marketing, branding, advertising and helping large, small and startup businesses, has implemented its knowledge and experience in this specialized platform to diagnose and improve the current state of businesses.<br />\r\nIn this platform, we receive business information from you in a systematic and systematic manner and after analyzing and analyzing it, we will provide you with a report on the current state, bottlenecks and points of improvement of the business&#39;s market-facing system. We also provide you with executive plans to improve the performance of the organization during dedicated consulting sessions.<br />\r\nIn the MetrixZ dashboard, you can receive personalized reports and an executive action plan to improve the performance of your market and sales system.</p>\r\n\r\n<p>You can contact us via the email address: <strong><span style="color:#8e54e9">Support@MetrixZ.com</span></strong>.</p>\r\n\r\n<p>Also, if you are looking to receive a dedicated subscription plan for your organization, share it with us from this section</p>\r\n\r\n<p><span style="color:#8e54e9"><strong>Receive dedicated services</strong></span></p>	<p>تیم MetrixZ، به پشتوانه 26 سال فعالیت تخصصی مشاوره و آموزش در حوزه های بازاریابی، برندسازی، تبلیغات و کمک به کسب و کارهای بزرگ، کوچک و استارتاپ ها؛ دانش و تجربه خود را به منظور آسیب شناسی و بهبود وضعیت موجود کسب و کارها در این پلتفرم تخصصی پیاده کرده است.<br />\r\nما در این پلتفرم، اطلاعات کسب و کار را بطور مدون و منظم از شما دریافت می کنیم و پس از آنالیز و تحلیل آنها، گزارشی از وضعیت موجود، گلوگاه ها و نقاط بهبود سیستم رو به بازارِ کسب و کار را در اختیار شما قرار خواهیم داد. همچنین طی جلسات مشاوره اختصاصی، برنامه ریزی های اجرایی به منظور ارتقای عملکرد سازمان را به شما ارائه می کنیم.<br />\r\nدر داشبورد MetrixZ شما می توانید گزارش های شخصی سازی شده و برنامه عملیاتی اجرایی برای بهبود عملکرد سیستم بازار و فروش خود دریافت کنید.<br />\r\n<br />\r\nبرای ارتباط با ما می توانید از طریق آدرس ایمیل: <strong><span style="color:#8e54e9">Support@MetrixZ.com </span></strong>اقدام کنید.<br />\r\n<br />\r\nهمچنین اگر به دنبال دریافت طرح اشتراک اختصاصی برای سازمان خود هستید، آنرا از این بخش با ما در میان بگذارید</p>\r\n\r\n<p><span style="color:#8e54e9"><strong>دریافت خدمات اختصاصی&nbsp;</strong></span><br />\r\n&nbsp;</p>	2025-07-14 15:57:00.003976+00	6
7	<p>In order to process the data and information you enter into this dashboard, the formulas and metrics unique to the MetrixZ platform are used. For this reason, the names of many of the outputs and reported items may be new to you, as most of our metrics are different from the usual and common metrics in the market.</p>\r\n\r\n<p>The rules governing data processing are the same for all our customers (no matter what subscription plan you use), but the purposes and scope of the data we process and the legal bases for such processing differ. Below is information about the bases for data processing within the framework of the purposes of the MetrixZ platform:<br />\r\n. We verify and evaluate your personal and organizational data. We use this information to provide core services, analytics and reports, improve the software, communicate with users and provide better support services, record user information at the time of registration, maintain transaction and activity information in the dashboard, automatically collect IP, cookies, pages viewed, commit to maintaining confidentiality and not sharing information without consent, use security measures to protect information, use cookies to improve the user experience. The information we collect from you includes:<br />\r\nPersonal and organizational account information<br />\r\nFinancial data<br />\r\nPerformance data<br />\r\nInteraction data<br />\r\nThe services that we provide to our customers on the MetrixZ platform in exchange for receiving information include the following actions:<br />\r\n1. Administrative activities related to concluding a service contract under the MetrixZ Terms of Service,<br />\r\n2. Creating a user account and authenticating the customer on the website and dashboard as well as providing services,<br />\r\n3. Save the settings you have made in your personal and organizational user account and the information you enter<br />\r\n4. Monitor the services in order to ensure their security and continuity,<br />\r\n5. Prepare and deliver reports ordered by users and hold dedicated consultation sessions<br />\r\n6. Review complaints, issue invoices, collect fees and control the quality of services</p>\r\n\r\n<p>. In order to better communicate with users and customers, we carefully review and analyze the requests, complaints or questions you send us through the available communication channels and contact portals in order to best respond to your request. We also have the right to use your personal data (mainly contact information) to the extent necessary to inform you about updates to the service features, changes to the privacy policy, general terms of service or other legal documents or to provide accounting and financial information.<br />\r\n. In order to monitor customer satisfaction and improve our services, we monitor how our customers and users use the services and the website and measure their satisfaction levels in order to improve the quality of the services we provide. For this purpose, we process our customers&#39; data, in particular the data contained in our responses to questions from surveys and forms used in surveys.<br />\r\n. We are committed to monitoring, preventing, detecting and combating fraud and abuse of the platform and our customers.</p>	<p>به منظور پردازش داده ها و اطلاعاتی که در این داشبورد وارد می کنید، از فرمول ها و سنجه های اختصاصی و منحصر به فرد پلتفرم MetrixZ استفاده می شود. به همین دلیل هم ممکن است نام بسیاری از خروجی ها و آیتم های گزارش داده شده برای شما جدید باشد زیرا اغلب سنجه های ما با سنجه های معمول و متداول حوزه بازار، متفاوت است.<br />\r\n<br />\r\nقوانین حاکم بر پردازش داده&zwnj;ها، برای تمامی مشتریان ما یکسان است (تفاوتی ندارد که شما از چه طرح اشتراکی استفاده می کنید) اما اهداف و دامنه داده&zwnj;هایی که ما پردازش می&zwnj;کنیم و مبانی قانونی چنین پردازشی متفاوت است. در زیر اطلاعاتی در مورد مبانی پردازش داده&zwnj;ها در چارچوب اهداف پلتفرم MetrixZ، آورده شده است:<br />\r\n<strong>. </strong>ما داده های مربوط به اطلاعات شخصی و سازمانی شما را صحت سنجی می کنیم و آنها را مورد ارزیابی قرار می دهیم. از این اطلاعات برای ارائه خدمات اصلی، تحلیل ها و گزارش ها، بهبود نرم&zwnj;افزار، ارتباط با کاربران و ارائه خدمات پشتیبانی هر چه بهتر، ثبت اطلاعات کاربران در زمان ثبت&zwnj;نام، نگهداری اطلاعات تراکنش&zwnj;ها و فعالیت&zwnj;ها در داشبورد، جمع&zwnj;آوری خودکار IP، کوکی&zwnj;ها، صفحات مشاهده شده، تعهد به حفظ محرمانگی و عدم اشتراک&zwnj;گذاری اطلاعات بدون رضایت، استفاده از تدابیر امنیتی جهت محافظت از اطلاعات، استفاده از کوکی&zwnj;ها برای بهبود تجربه کاربری، استفاده می کنیم. اطلاعاتی که از شما جمع آوری می کنیم شامل:<br />\r\nاطلاعات حساب کاربری شخصی و سازمانی<br />\r\nداده&zwnj;های مالی<br />\r\nداده&zwnj;های عملکردی<br />\r\nداده&zwnj;های تعاملی<br />\r\n<br />\r\nخدماتی که ما در پلتفرم MetrixZ در ازای دریاففت اطلاعات، به مشتریانمان ارائه می کنیم شامل اقدامات زیر است:<br />\r\n&nbsp; &nbsp; &nbsp; ۱. فعالیت&zwnj;های اداری مرتبط با انعقاد قرارداد خدمات تحت شرایط خدمات MetrixZ،<br />\r\n&nbsp; &nbsp; &nbsp; ۲. ایجاد حساب کاربری و احراز هویت مشتری در وب&zwnj;سایت و داشبورد و همچنین ارائه خدمات،<br />\r\n&nbsp; &nbsp; &nbsp; ۳. ذخیره تنظیمات انجام شده توسط شما در حساب کاربری شخصی و سازمانی و اطلاعاتی که وارد می کنید<br />\r\n&nbsp; &nbsp; &nbsp; ۴. نظارت بر خدمات به منظور اطمینان از امنیت و تداوم آنها،<br />\r\n&nbsp; &nbsp; &nbsp; ۵. تهیه و تحویل گزارش های سفارش داده شده توسط کاربران و برگزاری جلسات مشاوره اختصاصی<br />\r\n&nbsp; &nbsp; &nbsp; ۶. بررسی شکایات، صدور فاکتور، جمع&zwnj;آوری هزینه و کنترل کیفیت خدمات<br />\r\n&nbsp;<br />\r\n<strong><em>.</em></strong>&nbsp; به منظور برقراری ارتباط هر چه بهتربا کاربران و مشتریان، ما درخواست&zwnj;ها، شکایات یا سوالاتی که از طریق کانال&zwnj;های ارتباطی و درگاه های تماس موجود برای ما ارسال می کنید را به دقت بررسی و تحلیل می کنیم تا بهترین پاسخ را به درخواست شمما داده باشیم. ما همچنین حق داریم از داده&zwnj;های شخصی شما (عمدتاً اطلاعات تماس) تا حد لازم برای اطلاع&zwnj;رسانی به شما در مورد به&zwnj;روزرسانی&zwnj;های ویژگی&zwnj;های خدمات، تغییرات در سیاست حفظ حریم خصوصی، شرایط عمومی خدمات یا سایر اسناد قانونی یا ارائه اطلاعات حسابداری و مالی استفاده کنیم.<br />\r\n<strong>.&nbsp;</strong> به منظور بررسی رضایت مشتری و بهبود خدمات، ما شیوه استفاده مشتریان و کاربرانمان را از خدمات و وبسایت را بررسی می کنیم و درصد رضایت آنها را می سنجیم تا بتوانیم کیفیت خدمات ارائه شده خود را ارتقا ببخشیم. برای این منظور، ما داده&zwnj;های مشتریان خود، به ویژه داده&zwnj;های موجود در پاسخ به سوالات ما از نظرسنجی&zwnj;ها و فرم&zwnj;های استفاده شده در نظرسنجی را پردازش می کنیم.<br />\r\n<strong>.&nbsp;</strong> ما خود را ملزم به نظارت، پیشگیری، تشخیص و مبارزه با کلاهبرداری و سوءاستفاده از پلتفرم و مشتریانمان می دانیم.<br />\r\n&nbsp;</p>	2025-07-14 16:04:41.413663+00	7
8	<p>This platform, emphasizing the respect it places on users&#39; privacy, requests information from users to purchase, register a comment or use some features of the website and dashboard in order to provide them with safe and secure services.</p>\r\n\r\n<p>Definitions:<br />\r\n. Service or Dashboard: MetrixZ analytics platform including all tools and services<br />\r\n. User: A person or organization that creates an account and uses the services<br />\r\n. Data: Information entered by the user such as<br />\r\n. Personal or organizational information<br />\r\n. Financial information<br />\r\n. Brand information, advertising, sales, marketing, customers, operations, KPIs<br />\r\n. Content: Reports, images and outputs generated by MetrixZ</p>\r\n\r\n<p>Information collection method:<br />\r\nWe collect and analyze your personal and organizational information through the data you enter on this platform. This information includes:<br />\r\n. Personal information of the user such as name and surname, address, contact number, etc.<br />\r\n. Organizational information such as organization name, economic code, address, contact number, email, industry and type of business, etc.<br />\r\n. Information related to the market area such as sales and marketing information, advertising and branding<br />\r\n. Information related to visits and how the user uses the platform</p>\r\n\r\n<p>Terms and conditions of use of MetrixZ:<br />\r\n. Acceptance of MetrixZ rules and regulations and terms of use by registering and logging into the dashboard<br />\r\n. Acceptance of using this dashboard for legal purposes only<br />\r\n. Acceptance of the intellectual property of the MetrixZ content, which is reserved for us<br />\r\n. Acceptance that the recommendations provided in the reports are for guidance only and there is no guarantee of results (because the results obtained depend on your performance in implementing them)<br />\r\n.Acceptance that we reserve the right to change the terms of service and subscription fees at any time<br />\r\n. Acceptance of the use of your name and logo as a customer on the MetrixZ site<br />\r\n. In the event of termination of the subscription, access to, editing or deletion of data will be limited for the user<br />\r\n. The responsibility of third-party sites linked to MetrixZ lies with the third party and we have no responsibility for their content<br />\r\n. Providing the right to analyze and analyze user data by the MetrixZ dashboard, by registering and logging into the dashboard<br />\r\n. The MetrixZ platform reserves the right to edit and use user comments and information and may edit reviews and comments submitted by users in accordance with the website rules. If a comment or message sent by a user is subject to examples of criminal content, we may use the registered information for legal prosecution<br />\r\n. Users are responsible for maintaining their password and username. Users should not disclose this information to anyone else. In case of transferring a mobile number, a new number must be registered in the user profile<br />\r\n. This platform considers users&#39; personal or organizational information confidential and does not transfer it to any other person or organization, except by order of a competent judicial or administrative authority or in accordance with the prevailing laws and regulations of that country<br />\r\n. Like other websites, this platform uses IP collection and cookies, but tries to protect users&#39; information and prevent illegal access<br />\r\n. This platform has the right to change the terms and conditions of use of its website and dashboard whenever it deems necessary. These changes will be effective from the time of official announcement on the website and dashboard. Users are obliged to follow and be aware of these changes. Failure to be aware of or follow these changes by users cannot be cited as a reason for not adhering to the new rules<br />\r\n. We may change and update the content of this text without prior notice. We strive to provide a safe, convenient and pleasant service experience for our users. To make any online purchases and payments on the website or the MetrixZ platform dashboard, users must use bank accounts and card numbers in their own name. Using the bank information of another natural or legal person without legal permission can lead to legal issues. We will not be responsible for any improper or illegal use of bank accounts and card numbers by users.</p>	<p>این پلتفرم، با تاکید بر احترامی که برای حریم شخصی کاربران قائل است، برای خرید، ثبت نظر یا استفاده از برخی امکانات وب&zwnj;سایت و داشبورد، اطلاعاتی را از کاربران درخواست می&zwnj;کند تا بتواند خدماتی امن و مطمئن را به ایشان ارائه دهد.<br />\r\n<br />\r\n<strong>تعاریف:</strong><br />\r\n&nbsp; &nbsp; &nbsp;<strong>.</strong>&nbsp; سرویس یا داشبورد:&nbsp;پلتفرم تحلیلی MetrixZ شامل تمام ابزارها و خدمات<br />\r\n&nbsp; &nbsp; &nbsp;<strong>.</strong>&nbsp; کاربر:&nbsp;شخص و یا سازمانی که حساب کاربری ایجاد کرده و از خدمات استفاده می&zwnj;کند<br />\r\n&nbsp; &nbsp; &nbsp;<strong>.</strong>&nbsp; داده&zwnj;ها:&nbsp;اطلاعات واردشده توسط کاربر مانند<br />\r\n&nbsp; &nbsp; &nbsp;<strong>.</strong>&nbsp; اطلاعات شخصی یا سازمانی<br />\r\n&nbsp; &nbsp; &nbsp;<strong>.</strong>&nbsp; اطلاعات مالی<br />\r\n&nbsp; &nbsp; &nbsp;<strong>.</strong>&nbsp; اطلاعات برند، تبلیغات، فروش، بازاریابی، مشتریان، عملیاتی، KPIs<br />\r\n&nbsp; &nbsp; &nbsp;<strong>.</strong>&nbsp; محتوا:&nbsp;گزارش&zwnj;ها، تصاویر و خروجی&zwnj;های تولیدشده توسط MetrixZ<br />\r\n<br />\r\n<strong>شیوه جمع آوری اطلاعات:</strong><br />\r\n&nbsp; &nbsp; ما اطلاعات شخصی و سازمانی شما را بواسطه داده هایی که شما در این پلتفرم وارد می کنید جمع آوری کرده و مورد تجزیه و تحلیل قرار می دهیم. این اطلاعات شامل:<br />\r\n&nbsp; &nbsp; &nbsp;<strong>.</strong>&nbsp; اطلاعات شخصی کاربر مانند نام و نام خانوادگی، آدرس، شماره تماس و ...<br />\r\n&nbsp; &nbsp; &nbsp;<strong>.</strong>&nbsp; اطلاعات سازمانی مانند نام سازمان، کد اقتصادی، آدرس، شماره تماس، ایمیل، صنعت و نوع کسب و کار و ...<br />\r\n&nbsp; &nbsp; &nbsp;<strong>.</strong>&nbsp; اطلاعات مربوط به حوزه بازار مانند اطلاعات فروش و بازاریابی، تبلیغات و برندسازی<br />\r\n&nbsp; &nbsp; &nbsp;<strong>.</strong>&nbsp; اطلاعات مربوط به بازدیدها و شیوه استفاده کاربر از پلتفرم<br />\r\n<br />\r\n<strong>شرایط و ضوابط استفاده از MetrixZ:</strong><br />\r\n&nbsp; &nbsp; &nbsp;<strong>.</strong>&nbsp; پذیرش قوانین و مقررات MetrixZ و شرایط استفاده با ثبت نام و ورود به داشبورد<br />\r\n&nbsp; &nbsp; &nbsp;<strong>.</strong>&nbsp; پذیرشِ استفاده از این داشبورد تنها برای مقاصد قانونی<br />\r\n&nbsp; &nbsp; &nbsp;<strong>.</strong>&nbsp; قبولِ مالکیت معنوی محتوای MetrixZ ، که برای ما محفوظ است<br />\r\n&nbsp; &nbsp; &nbsp;<strong>.</strong>&nbsp; پذیرشِ اینکه توصیه&zwnj;هایی که در گزارش ها اارائه می شوند، جنبه راهنمایی دارند و تضمینی در نتایج وجود ندارد (زیرا نتایج حاصله به عملکرد شما در اجرا و پیاده سازی آنها بستگی دارد)<br />\r\n&nbsp; &nbsp; &nbsp;<strong>.</strong>&nbsp; پذیرشِ اینکه حق تغییر شرایط در ارائه خدمات و هزینه های اشتراک، در هر زمان برای ما محفوظ است<br />\r\n&nbsp; &nbsp; &nbsp;<strong>.</strong>&nbsp; پذیرش استفاده از نام و لوگوی شما، بعنوان مشتری بر روی سایت MetrixZ<br />\r\n&nbsp; &nbsp; &nbsp;<strong>.</strong>&nbsp; در صورت اتمامِ اشتراک، دسترسی و ویرایش یا حذف داده&zwnj;ها برای کاربر محدود خواهد شد<br />\r\n&nbsp; &nbsp; &nbsp;<strong>.</strong>&nbsp; مسئولیت سایت&zwnj;های شخص سومِ لینک&zwnj;شده با MetrixZ به عهده شخص سوم است و ما هیچگونه مسئولتی در قبال محتوای آنها نداریم<br />\r\n&nbsp; &nbsp; &nbsp;<strong>.</strong>&nbsp; ارائه حق آنالیز و تجزیه و تحلیل داده های کاربر توسط داشبورد MetrixZ، با ثبت نام و ورود به داشبورد<br />\r\n&nbsp; &nbsp; &nbsp;<strong>.</strong>&nbsp; پلتفرم MetrixZ، حق ویرایش و استفاده از نظرات و اطلاعات کاربران را برای خود محفوظ می دارد و&nbsp;ممکن است نقد و نظرهای ارسالی کاربران را در راستای رعایت قوانین وب سایت ویرایش کند. در صورتی که نظر یا پیام ارسال شده توسط کاربر، مشمول مصادیق محتوای مجرمانه باشد، ما می&zwnj;توایم از اطلاعات ثبت&zwnj;شده برای پیگیری قانونی استفاده کنیم<br />\r\n&nbsp; &nbsp; &nbsp;<strong>.</strong>&nbsp; حفظ و نگهداری رمز عبور و نام کاربری بر عهده کاربران است. کاربران نباید این اطلاعات را برای شخص دیگری فاش کنند. در صورت واگذاری شماره همراه، می بایست شماره جدیدی در پروفایل کاربری ثبت گردد<br />\r\n&nbsp; &nbsp; &nbsp;<strong>.</strong>&nbsp; این پلتفرم، اطلاعات شخصی و یا سازمانی کاربران را محرمانه می&zwnj;داند و آن را به هیچ شخص یا سازمان دیگری منتقل نمی&zwnj;کند، مگر با حکم مقام قضایی یا اداری صالحه یا طبق قوانین و مقررات رایج آن کشور<br />\r\n&nbsp; &nbsp; &nbsp;<strong>.</strong>&nbsp; این پلتفرم مانند سایر وب&zwnj;سایت&zwnj;ها از جمع&zwnj;آوری IP و کوکی&zwnj;ها استفاده می&zwnj;کند، اما تلاش می&zwnj;کند که اطلاعات کاربران را محافظت و از دسترسی&zwnj;های غیرقانونی جلوگیری کند<br />\r\n&nbsp; &nbsp; &nbsp;<strong>.</strong>&nbsp; این پلتفرم، حق دارد هر زمان که لازم بداند، شرایط و ضوابط استفاده از وب&zwnj;سایت و داشبورد خود را تغییر دهد. این تغییرات از زمان اعلام رسمی بر روی وب&zwnj;سایت و داشبورد، لازم&zwnj;الاجرا خواهند بود. کاربران موظف به دنبال کردن و آگاهی از این تغییرات هستند. عدم آگاهی یا پیگیری این تغییرات توسط کاربران، نمی&zwnj;تواند به عنوان دلیلی برای عدم پایبندی به قوانین جدید مورد استناد قرار گیرد<br />\r\n&nbsp; &nbsp; &nbsp;<strong>.</strong>&nbsp; ما می&zwnj;توانیم بدون اطلاع قبلی محتوای این متن را تغییر و بروزرسانی کنیم. تلاش ما برای تأمین تجربه دریافت خدماتی امن، راحت و خوشایند برای کاربرانمان است<br />\r\n&nbsp; &nbsp; &nbsp;<strong>.</strong>&nbsp; برای انجام هرگونه خرید اینترنتی و پرداخت در وب&zwnj;سایت و یا داشبورد پلتفرم MetrixZ، کاربران می بایست از حساب&zwnj;ها و شماره کارت&zwnj;های بانکی به نام خود استفاده کنند. استفاده از اطلاعات بانکی شخص حقیقی و یا حقوقیِ دیگری بدون اجازه قانونی می&zwnj;تواند منجر به مسائل حقوقی شود. ما هیچ مسئولیتی در قبال استفاده نادرست یا غیرقانونی از حساب&zwnj;ها و شماره کارت&zwnj;های بانکی توسط کاربران را نخواهیم داشت</p>	2025-07-14 16:08:03.694504+00	8
9	<p>(01/07/2025)</p>\r\n\r\n<p>You are currently running version 1.1 of this application.</p>	<p>(۱۴۰۴/۰۴/۰۴)</p>\r\n\r\n<p>در حال حاضر نسخه شما در حال کار با نسخه ۱.۱ این اپلیکیشن هستید</p>	2025-07-14 16:34:10.742172+00	9
1	<p>The type of subscription in MetrixZ depends on the two variables &quot;subscription duration&quot; and &quot;number of businesses/brands&quot; you want to analyze.<br />\r\nThe subscription categories in this dashboard are as follows:</p>\r\n\r\n<p>1- Single business analysis<br />\r\n1-1- Quarter<br />\r\n1-2- Half-year<br />\r\n1-3- Yearly</p>\r\n\r\n<p>2- Multi-business analysis<br />\r\n2-1- Quarter<br />\r\n2-2- Half-year<br />\r\n2-3- Yearly</p>\r\n\r\n<p>3- Special subscription<br />\r\nIt is for businesses or brands that want to analyze more than 7 businesses or have special conditions. These businesses can benefit from a dedicated plan by sending us a message</p>\r\n\r\n<p>You can choose the type of plan you need according to your needs and the businesses you intend to analyze</p>\r\n\r\n<p>Of course, at the beginning of working with this dashboard, you can only use the &quot;Single Business/Brand&quot; analysis plan, and after receiving the reports and analyses related to this plan, your access to the plans related to multi-business analysis will be activated</p>	<p>نوعِ اشتراک در MetrixZ به دو متغیر &quot;مدت زمان اشتراک&quot; و &quot;تعداد کسب و کارها/ برندهایی&quot; که می خواهید آنها را آنالیز کنید بستگی دارد.<br />\r\nدسته بندی اشتراک در این داشبورد به شرح زیر است:<br />\r\n<br />\r\n<strong>&nbsp; ۱- آنالیز یک کسب و کار</strong><br />\r\n&nbsp; &nbsp; &nbsp; &nbsp;۱-۱- سه ماهه<br />\r\n&nbsp; &nbsp; &nbsp; &nbsp;۱-۲- شش ماهه<br />\r\n&nbsp; &nbsp; &nbsp; &nbsp;۱-۳- یکساله<br />\r\n<strong>&nbsp; ۲- آنالیز چند کسب و کار</strong><br />\r\n&nbsp; &nbsp; &nbsp; &nbsp;۲-۱- سه ماهه<br />\r\n&nbsp; &nbsp; &nbsp; &nbsp;۲-۲- شش ماهه<br />\r\n&nbsp; &nbsp; &nbsp; &nbsp;۲-۳- یکساله<br />\r\n<strong>&nbsp; ۳- اشتراک ویژه</strong><br />\r\nمخصوص کسب و کارها یا برندهایی است که می خواهند بیشتر از 7 کسب و کار را تجزیه و تحلیل کنند و یا شرایط ویژه ای دارند. این دسته از کسب و کارها می توانند از طریق ارسال پیام برای ما، از طرح اختصاصی برخوردار شوند<br />\r\n<br />\r\nشما می توانید متناسب با نیاز خود و کسب و کارهایی که قصد تحلیل آنها را دارید، نوع طرح مورد نیاز خود را انتخاب نمائید<br />\r\nالبته در ابتدای کار با این داشبورد، تنها می توانید از طرح آنالیز &quot;یک کسب و کار/ برند&quot; استفاده کنید و پس از دریافت گزارش ها و تحلیل های مربوط به این طرح، دسترسی شما به طرح های مربوط به آنالیز چند کسب و کار، فعال خواهد شد</p>	2025-07-14 14:10:39.989845+00	1
\.


--
-- Data for Name: dashboardContent_mainmenu; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public."dashboardContent_mainmenu" (_id, name_en, name_fa, "subCategory_id") FROM stdin;
1	how to purchase a subscription	شیوه خرید اشتراک	1
2	Privacy and Security	حریم خصوصی و امنیت	1
3	Announcements	اطلاعیه ها	1
\.


--
-- Data for Name: dashboardContent_subcategory; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public."dashboardContent_subcategory" (_id, name_en, name_fa, color, icon, category_id, "hoverIcon") FROM stdin;
1	Subscription and Purchase of Plans	اشتراک و خرید طرح	#75AAFF	wallet-purlpe	1	wallet-hover
2	Add Business	اضافه کردن کسب و کار	#FFD008	folder-add-purple	1	folder-add-hover
3	Start Guidance	راهنمای شروع	#8e54e9	location-purple	1	location-hover
4	Entering Data and Receiving Reports	ورود اطلاعات و دریافت گزارش	#01FF2A	status-up-purple	1	status-up-hover
5	Frequently Questions	پرسش های متداول	#DCD9FF	message-question-purple	1	message-question-hover
6	Contact Us	ارتباط با ما	#D81C60	messages-3-purple	1	messages-3-hover
\.


--
-- Data for Name: dashboardContent_submenu; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public."dashboardContent_submenu" (_id, name_en, name_fa, "mainMenu_id") FROM stdin;
1	I.  Types of Subscriptions	I.  انواع اشتراک	1
2	II.  How to purchase and access a subscription	II.  شیوه خرید و دسترسی به اشتراک	1
3	III.  Payment terms	III.  شرایط پرداخت	1
4	IV.  How to purchase additional reports and advice	IV.  شیوه خرید گزارش و مشاوره اضافه تر	1
5	V.  Canceling your account and suspending your subscription	V.   لغو حساب کاربری و معلق کردن اشتراک	1
6	I. About us and how to contact us	I.    درباره ما و شیوه برقراری ارتباط با ما	2
7	II.   Your information and how it is processed	II.  اطلاعات شما و شیوه پردازشِ آن	2
8	III.  Privacy and user information protection policy	III.  سیاست حفظ محرمانگی و اطلاعات کاربران	2
9	Metrixz Verion	ورژن Metrixz	3
\.


--
-- Data for Name: django_admin_log; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.django_admin_log (id, action_time, object_id, object_repr, action_flag, change_message, content_type_id, user_id) FROM stdin;
1	2025-02-20 10:05:38.434428+00	1	user@metrix.com	2	[{"changed": {"fields": ["Username", "Email address"]}}]	4	2
2	2025-02-20 10:06:44.652344+00	1	user@metrix.com	2	[{"changed": {"fields": ["password"]}}]	4	2
3	2025-02-20 10:06:48.491612+00	1	user@metrix.com	2	[]	4	2
4	2025-02-20 10:07:20.688819+00	1	user@metrixz.com	2	[{"changed": {"fields": ["Username", "Email address"]}}]	4	2
5	2025-02-20 10:45:40.638121+00	1	None - 	1	[{"added": {}}]	23	2
6	2025-02-20 10:45:54.614923+00	1	۲۳۴۲۳۴۳ - 	2	[{"changed": {"fields": ["Number inbox"]}}]	23	2
7	2025-02-20 10:46:26.485867+00	2	۲۴۲۳۴ - 	1	[{"added": {}}]	23	2
8	2025-03-03 12:31:27.077279+00	3	تابستان - ۱۴۰۳- برج افکن 	2	[{"changed": {"fields": ["PercentComplete"]}}]	12	2
9	2025-03-03 12:38:32.369785+00	3	تابستان - ۱۴۰۳- برج افکن 	2	[{"changed": {"fields": ["PercentComplete"]}}]	12	2
10	2025-03-03 15:25:15.408187+00	3	تابستان - ۱۴۰۳- برج افکن 	2	[{"changed": {"fields": ["PercentComplete"]}}]	12	2
11	2025-03-04 07:51:39.7536+00	3	zshangii@gmail.com	2	[{"changed": {"fields": ["Username", "Email address"]}}]	4	2
12	2025-03-04 08:36:18.441541+00	4	zshangi@gmail.com	3		4	2
13	2025-03-04 09:08:25.437097+00	5	zshangi@gmail.com	3		4	2
14	2025-03-04 09:28:13.499696+00	3	100 	2	[{"changed": {"fields": ["PercentComplete"]}}]	19	2
15	2025-03-04 09:28:29.849686+00	2	تابستان - ۱۴۰۳ 	2	[{"changed": {"fields": ["PercentComplete"]}}]	12	2
16	2025-03-04 11:49:39.015669+00	1	I1	1	[{"added": {}}]	28	2
17	2025-03-04 11:51:11.826237+00	1	I1	2	[{"changed": {"fields": ["TitleEn", "DescEn", "TitleFa", "DescFa"]}}]	28	2
18	2025-03-04 12:03:21.31951+00	2	I34	1	[{"added": {}}]	28	2
19	2025-03-04 12:06:40.265305+00	3	ّI36	1	[{"added": {}}]	28	2
20	2025-03-04 13:00:44.920515+00	5	آنجلس - 7 روز نخست سال 	2	[{"changed": {"fields": ["PercentComplete"]}}]	12	2
21	2025-03-04 13:00:50.057079+00	5	آنجلس - 7 روز نخست سال 	2	[]	12	2
22	2025-03-04 13:02:06.472545+00	4	صبا طب پاسارگاد	2	[]	18	2
23	2025-03-04 13:02:23.769494+00	5	آنجلس - 7 روز نخست سال 	2	[]	12	2
24	2025-03-04 13:02:56.38539+00	5	آنجلس - 7 روز نخست سال 	2	[]	12	2
25	2025-03-04 13:03:07.233379+00	4	زمستان - ۱۴۰۳ - برج افکن 	2	[]	12	2
26	2025-03-04 13:07:11.2653+00	5	آنجلس - 7 روز نخست سال 	2	[{"changed": {"fields": ["PercentComplete"]}}]	12	2
27	2025-03-04 13:08:57.134345+00	5	آنجلس - 7 روز نخست سال 	2	[]	12	2
28	2025-03-04 13:10:14.069168+00	5	آنجلس - 7 روز نخست سال 	2	[{"changed": {"fields": ["PercentComplete"]}}]	12	2
29	2025-03-04 13:15:49.146518+00	5	آنجلس - 7 روز نخست سال 	2	[{"changed": {"fields": ["PercentComplete"]}}]	12	2
30	2025-03-04 13:18:52.86415+00	5	آنجلس - 7 روز نخست سال 	2	[]	12	2
31	2025-03-04 13:20:07.499101+00	5	آنجلس - 7 روز نخست سال 	2	[{"changed": {"fields": ["PercentComplete"]}}]	12	2
32	2025-03-04 13:20:18.172242+00	4	100 	2	[]	19	2
33	2025-03-04 13:21:07.971237+00	5	آنجلس - 7 روز نخست سال 	2	[]	12	2
34	2025-03-04 13:28:11.580176+00	5	آنجلس - 7 روز نخست سال 	2	[{"changed": {"fields": ["PercentComplete"]}}]	12	2
35	2025-03-04 13:46:57.380256+00	5	آنجلس - 7 روز نخست سال 	2	[]	12	2
43	2025-04-17 09:07:12.466812+00	14	zohrehshangi783@gmail.com	3		4	2
44	2025-04-17 09:07:12.477645+00	13	zshangi@gmail.com	3		4	2
45	2025-04-17 09:55:23.560677+00	15	zshangi@gmail.com	3		4	2
46	2025-04-17 10:19:24.483837+00	2	شرکت ساختمانی	2	[{"changed": {"fields": ["User"]}}]	18	2
47	2025-04-17 10:20:32.775531+00	3	صبا طب	2	[{"changed": {"fields": ["User"]}}]	18	2
48	2025-04-18 08:34:02.290645+00	16	zshangi@gmail.com	3		4	2
49	2025-04-18 08:36:02.017205+00	17	zshangi@gmail.com	3		4	2
50	2025-04-18 08:40:11.148496+00	19	zshangi@gmail.com	3		4	2
51	2025-04-18 08:40:11.154421+00	18	zshangii@gmail.com	3		4	2
52	2025-04-18 09:00:40.471753+00	20	zshangi@gmail.com	3		4	2
53	2025-04-18 09:05:16.478998+00	21	zshangi@gmail.com	3		4	2
54	2025-04-18 09:49:57.635228+00	7	metrixz.site@gmail.com	2	[{"changed": {"fields": ["password"]}}]	4	2
55	2025-04-18 09:56:21.168087+00	22	zshangi@gmail.com	3		4	2
56	2025-04-19 07:10:46.695667+00	24	zohrehshangi783@gmail.com	3		4	2
57	2025-04-21 08:40:15.412696+00	1	I1	2	[{"changed": {"fields": ["Image"]}}]	28	2
58	2025-04-21 08:41:33.071656+00	2	I34	2	[{"changed": {"fields": ["Image"]}}]	28	2
59	2025-04-21 09:53:34.445106+00	2	I34	2	[{"changed": {"fields": ["upload"]}}]	28	2
60	2025-04-21 10:00:52.434207+00	2	I34	2	[{"changed": {"fields": ["Upload image (will be converted to base64)"]}}]	28	2
61	2025-04-21 10:10:18.970948+00	3	ّI36	2	[{"changed": {"fields": ["Upload image (will be converted to base64)"]}}]	28	2
62	2025-04-21 10:13:23.06255+00	4	I30	1	[{"added": {}}]	28	2
63	2025-04-21 10:14:49.602674+00	1	I1	2	[{"changed": {"fields": ["Upload image (will be converted to base64)"]}}]	28	2
64	2025-04-21 10:17:42.467047+00	5	I33	1	[{"added": {}}]	28	2
65	2025-04-21 10:24:38.030321+00	5	I33	2	[{"changed": {"fields": ["Upload image (will be converted to base64)"]}}]	28	2
66	2025-04-21 10:24:39.408602+00	5	I33	2	[{"changed": {"fields": ["Upload image (will be converted to base64)"]}}]	28	2
67	2025-04-21 12:28:21.029506+00	3	I36	2	[{"changed": {"fields": ["Name"]}}]	28	2
68	2025-04-21 12:30:18.176187+00	3	I36	2	[{"changed": {"fields": ["Upload image (will be converted to base64)"]}}]	28	2
69	2025-04-21 12:30:34.044655+00	5	I33	2	[{"changed": {"fields": ["Upload image (will be converted to base64)"]}}]	28	2
70	2025-04-21 12:32:28.52016+00	6	I3	1	[{"added": {}}]	28	2
71	2025-04-21 12:33:48.148236+00	7	I12	1	[{"added": {}}]	28	2
72	2025-04-21 12:34:59.729852+00	7	I12	2	[{"changed": {"fields": ["Upload image (will be converted to base64)"]}}]	28	2
73	2025-04-21 13:20:46.799084+00	8	I6	1	[{"added": {}}]	28	2
74	2025-04-22 07:34:03.12366+00	25	zohrehshangi783@gmail.com	3		4	2
75	2025-04-22 08:17:12.851829+00	9	I7	1	[{"added": {}}]	28	2
76	2025-04-22 08:17:20.538756+00	8	I6	2	[{"changed": {"fields": ["Upload image (will be converted to base64)"]}}]	28	2
77	2025-04-22 08:22:52.855116+00	10	I27	1	[{"added": {}}]	28	2
78	2025-04-22 11:48:34.035582+00	26	zohrehshangi783@gmail.com	3		4	2
79	2025-04-22 11:48:34.03996+00	23	zshangi@gmail.com	3		4	2
80	2025-04-22 13:03:13.25687+00	28	zohrehshangi783@gmail.com	3		4	2
81	2025-04-22 13:03:13.26345+00	27	zshangi@gmail.com	3		4	2
82	2025-04-22 14:06:11.060646+00	29	zohrehshangi783@gmail.com	3		4	2
83	2025-04-28 07:49:03.695057+00	1	business	1	[{"added": {}}]	31	2
84	2025-04-28 07:51:02.790546+00	1	business analysis	1	[{"added": {}}]	30	2
85	2025-04-28 07:52:09.791989+00	1	The Importance of Accurate Data in Business Intelligence: Building a Solid Foundation	1	[{"added": {}}]	32	2
86	2025-04-28 15:50:04.867264+00	9	برند هلدینگ	2	[{"changed": {"fields": ["User"]}}]	18	2
87	2025-04-28 15:50:13.263281+00	2	شرکت ساختمانی	2	[{"changed": {"fields": ["User"]}}]	18	2
88	2025-04-28 15:50:24.125081+00	3	صبا طب	2	[{"changed": {"fields": ["User"]}}]	18	2
89	2025-04-28 15:50:51.076055+00	6	n.ghobaei@gmail.com	2	[{"changed": {"fields": ["password"]}}]	4	2
90	2025-04-28 15:52:53.647791+00	5	پلتفرمیشن	2	[{"changed": {"fields": ["User"]}}]	18	2
91	2025-04-28 15:52:59.79773+00	4	صبا طب پاسارگاد	2	[]	18	2
92	2025-04-28 15:53:04.914556+00	3	صبا طب	2	[]	18	2
93	2025-04-28 15:53:48.192384+00	2	۲۴۲۳۴ - 	2	[{"changed": {"fields": ["Receiver"]}}]	23	2
94	2025-04-28 15:53:56.825873+00	1	۲۳۴۲۳۴۳ - 	2	[{"changed": {"fields": ["Receiver"]}}]	23	2
95	2025-04-28 15:55:43.562424+00	4	100 	2	[{"changed": {"fields": ["PercentComplete"]}}]	21	2
96	2025-04-29 10:38:25.165029+00	30	zshangi@gmail.com	3		4	2
97	2025-04-29 10:39:19.934696+00	32	zshangi@gmail.com	3		4	2
98	2025-04-29 10:40:11.457262+00	33	zshangi@gmail.com	3		4	2
99	2025-04-29 10:41:41.29583+00	34	zshangi@gmail.com	3		4	2
100	2025-05-12 12:33:14.697308+00	31	zohrehshangi783@gmail.com	3		4	2
101	2025-05-13 14:36:35.102299+00	5	آنجلس - 7 روز نخست سال 	2	[{"changed": {"fields": ["ReportSubmit"]}}]	12	2
102	2025-05-13 14:36:53.535064+00	2	گزارش تابستان ۱۴۰۳ 	2	[{"changed": {"fields": ["Dataseries", "Creator"]}}]	13	2
103	2025-05-13 14:37:05.260173+00	1	گزارش بهار ۱۴۰۳ 	2	[{"changed": {"fields": ["Dataseries", "Creator"]}}]	13	2
104	2025-05-26 11:48:18.135605+00	1	The Importance of Accurate Data in Business Intelligence: Building a Solid Foundation	2	[{"changed": {"fields": ["TypeLang"]}}]	32	2
105	2025-05-26 11:57:59.871854+00	2	How do dashboards transform your decision-making?	1	[{"added": {}}]	32	2
106	2025-05-26 11:59:42.665986+00	2	How do dashboards transform your decision-making?	2	[{"changed": {"fields": ["Image"]}}]	32	2
107	2025-05-26 12:02:19.975684+00	3	Business Dashboards: The Digital Compass of Smart Managers	1	[{"added": {}}]	32	2
108	2025-05-26 12:04:14.973895+00	4	Why does every business need a dashboard?	1	[{"added": {}}]	32	2
109	2025-06-02 11:35:37.616872+00	1	اشتراک سه ماهه / یک کسب و کار	1	[{"added": {}}]	26	2
110	2025-06-02 11:35:59.129682+00	1	70837841401	1	[{"added": {}}]	27	2
111	2025-06-02 11:37:10.988667+00	3	report-2025-06-02-15-06	3		13	2
112	2025-06-02 11:37:10.992414+00	2	گزارش تابستان ۱۴۰۳	3		13	2
113	2025-06-02 11:37:10.994741+00	1	گزارش بهار ۱۴۰۳	3		13	2
114	2025-06-02 16:26:11.434727+00	8	asd - None - None	3		11	2
115	2025-06-02 16:26:32.486223+00	5	آنجلس - [] - []	3		11	2
116	2025-06-02 16:26:41.497839+00	4	آنجلس - ["سایر","پزشکی و آزمایشگاهی"] - ["B2B"]	2	[{"changed": {"fields": ["Name", "Company"]}}]	11	2
117	2025-06-02 16:26:56.366431+00	10	اولین برند هلدینگ - None - None	3		11	2
118	2025-06-02 16:26:56.369719+00	2	برند دوم - [" مد و فشن "] - ["B2B","H2H"]	3		11	2
119	2025-06-02 16:26:56.371879+00	1	برند اول - ["تبلیغات"] - ["B2B"]	3		11	2
120	2025-06-02 16:27:08.060361+00	26	تابستان وحشی 	2	[]	12	2
121	2025-06-02 16:27:19.733853+00	5	آنجلس - 7 روز نخست سال 	2	[{"changed": {"fields": ["Brandprofile"]}}]	12	2
122	2025-06-02 16:27:29.804303+00	2	تابستان - ۱۴۰۳ 	2	[{"changed": {"fields": ["Brandprofile"]}}]	12	2
123	2025-06-02 16:27:38.595288+00	2	تابستان - ۱۴۰۳ 	3		12	2
124	2025-06-02 16:27:38.602544+00	1	بهار - ۱۴۰۳ 	3		12	2
125	2025-06-02 16:27:49.222344+00	7	دسته تست 	3		12	2
126	2025-06-02 16:28:04.764937+00	25	تابستان وحشی 	3		12	2
127	2025-06-02 16:28:04.769606+00	23	زمستان 1404 	3		12	2
128	2025-06-02 16:28:04.771727+00	21	زمستان 1404 	3		12	2
129	2025-06-02 16:28:04.774679+00	20	زمستان 1404 	3		12	2
130	2025-06-02 16:28:04.777335+00	19	زمستان 1404 	3		12	2
131	2025-06-02 16:28:04.780237+00	18	زمستان 1404 	3		12	2
132	2025-06-02 16:28:04.784061+00	17	زمستان 1404 	3		12	2
133	2025-06-02 16:28:04.786118+00	16	تابستان 1404 	3		12	2
134	2025-06-02 16:28:18.831629+00	8	اردیبهشت 1404 	2	[{"changed": {"fields": ["Brandprofile"]}}]	12	2
135	2025-06-02 16:28:24.538971+00	24	زمستان 1404 	2	[]	12	2
136	2025-06-02 16:28:29.171279+00	13	تابستان 1404 	2	[]	12	2
137	2025-06-02 16:28:33.38249+00	12	بهار 1404 	2	[]	12	2
138	2025-06-02 16:28:39.044216+00	10	دسته اطلاعات 1403 	2	[{"changed": {"fields": ["Brandprofile"]}}]	12	2
139	2025-06-02 16:28:46.209844+00	5	آنجلس - 7 روز نخست سال 	2	[]	12	2
140	2025-06-02 16:29:28.894821+00	9	0	2	[{"changed": {"fields": ["PercentComplete"]}}]	16	2
141	2025-06-02 16:29:37.62533+00	8	0	2	[{"changed": {"fields": ["PercentComplete"]}}]	16	2
142	2025-06-02 16:29:43.77127+00	7	0	2	[{"changed": {"fields": ["PercentComplete"]}}]	16	2
143	2025-06-02 16:29:51.747103+00	6	0	2	[{"changed": {"fields": ["PercentComplete"]}}]	16	2
144	2025-06-02 16:29:57.601891+00	5	0	2	[{"changed": {"fields": ["PercentComplete"]}}]	16	2
145	2025-06-02 16:31:10.137428+00	4	100	2	[{"changed": {"fields": ["QB01", "QB02", "QB04", "QB05", "QB06", "QB07", "QB08", "QB09", "QB10", "QB11", "QB13", "QB14", "QB15", "QB16", "QB17", "QB20", "QB21", "QB22", "QB23", "QB56"]}}]	16	2
146	2025-06-02 16:31:25.403801+00	3	100	2	[{"changed": {"fields": ["Dataseries", "QB03", "QB04"]}}]	16	2
147	2025-06-02 16:31:30.53887+00	2	100	2	[]	16	2
148	2025-06-02 16:31:42.086805+00	1	100	2	[{"changed": {"fields": ["Dataseries"]}}]	16	2
149	2025-06-02 16:38:42.800854+00	4	2025-05-08 08:31:59.711482+00:00 	2	[{"changed": {"fields": ["Brandprofile"]}}]	17	2
150	2025-06-02 16:38:55.348531+00	1	2025-02-20 10:18:00.686758+00:00 	2	[]	17	2
151	2025-06-02 16:38:59.176592+00	1	2025-02-20 10:18:00.686758+00:00 	2	[]	17	2
152	2025-06-02 16:39:03.642695+00	1	2025-02-20 10:18:00.686758+00:00 	2	[]	17	2
153	2025-06-02 16:39:08.230016+00	1	2025-02-20 10:18:00.686758+00:00 	3		17	2
154	2025-06-02 16:43:23.200591+00	3	2025-03-04 12:02:55.459961+00:00 	3		17	2
155	2025-06-02 16:43:28.594552+00	5	2025-05-25 08:08:06.294576+00:00 	2	[]	17	2
156	2025-06-02 16:43:34.586651+00	4	2025-05-08 08:31:59.711482+00:00 	2	[]	17	2
157	2025-06-02 16:49:35.037458+00	4	100	2	[{"changed": {"fields": ["QB26", "QB26a", "QB27", "QB27a", "QB28", "QB28a", "QB29", "QB29a", "QB30"]}}]	29	2
158	2025-06-09 08:11:47.76005+00	36	zohrehshangi783@gmail.com	3		4	2
159	2025-06-09 08:12:24.699849+00	8	برند هلدینگ	3		18	2
160	2025-06-09 08:12:45.023017+00	1	برند هلدینگ	3		18	2
161	2025-06-09 08:47:08.442492+00	40	user@metrixz.com	1	[{"added": {}}]	4	2
162	2025-06-09 08:47:13.167681+00	40	user@metrixz.com	2	[]	4	2
163	2025-06-09 08:48:31.926556+00	37	None - None (email)	1	[{"added": {}}]	22	2
164	2025-06-10 13:22:23.868161+00	41	Dr.Khanlar	1	[{"added": {}}]	4	2
165	2025-06-10 13:23:16.813469+00	41	Dr.Khanlar	2	[{"changed": {"fields": ["First name", "Last name"]}}]	4	2
166	2025-06-10 13:23:47.20425+00	41	Dr.Khanlar	2	[]	4	2
167	2025-06-10 13:24:19.747972+00	38	None - None (email)	1	[{"added": {}}]	22	2
168	2025-06-10 13:24:46.258812+00	8	70837841401	1	[{"added": {}}]	27	2
169	2025-06-10 13:24:46.9055+00	9	70837841401	1	[{"added": {}}]	27	2
170	2025-06-10 13:24:57.046509+00	9	708378414011	2	[{"changed": {"fields": ["Ref id"]}}]	27	2
171	2025-06-10 13:25:05.136326+00	8	70837841401	3		27	2
172	2025-06-10 13:28:04.174898+00	9	708378414011	2	[]	27	2
173	2025-06-10 14:48:22.953292+00	38	None - None (email)	2	[{"changed": {"fields": ["Guide shown", "GuideAnalysis shown"]}}]	22	2
174	2025-06-11 15:14:24.472874+00	11	asd	3		18	2
175	2025-06-11 15:15:43.190712+00	3	2025051101 - 	1	[{"added": {}}]	23	2
176	2025-06-11 15:15:51.568359+00	3	2025051101 - 	2	[]	23	2
177	2025-06-11 15:15:54.752725+00	3	2025051101 - 	2	[]	23	2
178	2025-06-11 15:16:50.32062+00	4	202505110۲ - 	1	[{"added": {}}]	23	2
179	2025-06-11 15:17:42.314008+00	9	708378414011	2	[]	27	2
180	2025-06-11 15:19:07.090028+00	7	A0000000000000000000000000001qv3gdp8	3		27	2
181	2025-06-11 15:19:07.094125+00	6	A000000000000000000000000000qy1p7mlo	3		27	2
182	2025-06-11 15:19:07.098003+00	5	A0000000000000000000000000002qnznwxl	3		27	2
183	2025-06-11 15:19:07.099455+00	4	A000000000000000000000000000y5v7vwmz	3		27	2
184	2025-06-11 15:19:13.248188+00	2	A000000000000000000000000000ngpjzqmp	3		27	2
185	2025-06-11 15:19:32.17116+00	1	70837841401	2	[{"changed": {"fields": ["User"]}}]	27	2
186	2025-06-11 15:21:49.972686+00	9	708378414011	2	[]	27	2
187	2025-06-11 15:21:57.612616+00	3	70908104801	2	[{"changed": {"fields": ["Price"]}}]	27	2
188	2025-06-11 15:22:27.457577+00	1	اشتراک یک ساله / یک کسب و کار	2	[{"changed": {"fields": ["Name", "Duration", "Price"]}}]	26	2
189	2025-06-11 15:22:39.458263+00	9	708378414011	3		27	2
190	2025-06-11 15:22:43.936093+00	1	70837841401	2	[]	27	2
191	2025-06-11 15:22:51.528794+00	3	70908104801	2	[]	27	2
192	2025-06-11 15:23:06.144125+00	3	70908104801	2	[{"changed": {"fields": ["Price"]}}]	27	2
193	2025-06-11 15:23:12.269525+00	3	70908104801	2	[]	27	2
194	2025-06-11 15:23:31.957352+00	3	70908104801	2	[]	27	2
195	2025-06-11 15:23:36.187607+00	3	70908104801	2	[]	27	2
196	2025-06-11 15:23:43.204396+00	1	70837841401	2	[{"changed": {"fields": ["Price"]}}]	27	2
197	2025-06-11 15:24:54.521538+00	39	zohrehshangi783@gmail.com	3		4	2
198	2025-06-11 15:25:25.384299+00	35	zshangi@gmail.com	2	[{"changed": {"fields": ["password"]}}]	4	2
199	2025-06-11 16:20:17.873537+00	38	None - None (email)	2	[{"changed": {"fields": ["Guide shown"]}}]	22	2
200	2025-06-12 07:37:52.058349+00	42	zohrehshangi783@gmail.com	3		4	2
201	2025-06-12 07:46:03.472897+00	43	zohrehshangi783@gmail.com	3		4	2
202	2025-06-12 09:11:19.813884+00	10	709081048011	1	[{"added": {}}]	27	2
203	2025-06-12 09:41:48.00467+00	38	Dr.Khanlar (email)	2	[{"changed": {"fields": ["Guide shown"]}}]	22	2
204	2025-06-29 12:32:58.752529+00	38	Dr.Khanlar (email)	2	[{"changed": {"fields": ["Guide shown"]}}]	22	2
205	2025-06-29 12:33:30.599252+00	44	zohrehshangi783@gmail.com	3		4	2
206	2025-06-29 12:33:30.603506+00	35	zshangi@gmail.com	3		4	2
207	2025-06-29 12:35:32.905733+00	45	zshangi@gmail.com	3		4	2
208	2025-06-29 12:41:03.158163+00	46	zshangi@gmail.com	3		4	2
209	2025-07-14 12:32:26.580067+00	1	Support	1	[{"added": {}}]	37	2
210	2025-07-14 12:34:41.163521+00	1	Subscription and Purchase of Plans	1	[{"added": {}}]	40	2
211	2025-07-14 12:35:54.876407+00	1	Subscription and Purchase of Plans	2	[{"changed": {"fields": ["Icon", "HoverIcon"]}}]	40	2
212	2025-07-14 12:38:57.97575+00	2	Add Business	1	[{"added": {}}]	40	2
213	2025-07-14 12:41:24.506152+00	3	Start Guidance	1	[{"added": {}}]	40	2
214	2025-07-14 12:44:02.278645+00	4	Entering Data and Receiving Reports	1	[{"added": {}}]	40	2
215	2025-07-14 12:45:51.981451+00	5	Frequently Questions	1	[{"added": {}}]	40	2
216	2025-07-14 12:47:36.731149+00	6	Contact Us	1	[{"added": {}}]	40	2
217	2025-07-14 14:03:10.782093+00	1	how to purchase a subscription	1	[{"added": {}}]	38	2
218	2025-07-14 14:04:14.010915+00	2	Privacy and Security	1	[{"added": {}}]	38	2
219	2025-07-14 14:04:44.5993+00	3	Announcements	1	[{"added": {}}]	38	2
220	2025-07-14 14:05:33.935281+00	1	Types of Subscriptions	1	[{"added": {}}]	39	2
221	2025-07-14 14:06:35.018817+00	2	How to purchase and access a subscription	1	[{"added": {}}]	39	2
222	2025-07-14 14:07:04.164231+00	3	Payment terms	1	[{"added": {}}]	39	2
223	2025-07-14 14:07:55.302926+00	4	How to purchase additional reports and advice	1	[{"added": {}}]	39	2
224	2025-07-14 14:08:19.460763+00	5	Canceling your account and suspending your subscription	1	[{"added": {}}]	39	2
225	2025-07-14 14:10:39.9934+00	1	Types of Subscriptions	1	[{"added": {}}]	41	2
226	2025-07-14 14:11:26.165221+00	1	I.  Types of Subscriptions	2	[{"changed": {"fields": ["Name en", "Name fa"]}}]	39	2
227	2025-07-14 14:11:46.108023+00	2	II.  How to purchase and access a subscription	2	[{"changed": {"fields": ["Name en", "Name fa"]}}]	39	2
228	2025-07-14 14:12:05.09545+00	3	III.  Payment terms	2	[{"changed": {"fields": ["Name en", "Name fa"]}}]	39	2
229	2025-07-14 14:12:33.879011+00	4	IV.  How to purchase additional reports and advice	2	[{"changed": {"fields": ["Name en", "Name fa"]}}]	39	2
230	2025-07-14 14:12:57.096384+00	5	V.  Canceling your account and suspending your subscription	2	[{"changed": {"fields": ["Name en", "Name fa"]}}]	39	2
231	2025-07-14 14:20:58.872571+00	2	II.  How to purchase and access a subscription	1	[{"added": {}}]	41	2
232	2025-07-14 14:26:23.508595+00	2	II.  How to purchase and access a subscription	2	[{"changed": {"fields": ["Content en", "Content fa"]}}]	41	2
233	2025-07-14 14:29:15.287971+00	3	III.  Payment terms	1	[{"added": {}}]	41	2
234	2025-07-14 14:57:52.117567+00	4	IV.  How to purchase additional reports and advice	1	[{"added": {}}]	41	2
235	2025-07-14 15:00:59.050143+00	5	V.  Canceling your account and suspending your subscription	1	[{"added": {}}]	41	2
236	2025-07-14 15:11:23.173627+00	6	I. About us and how to contact us	1	[{"added": {}}]	39	2
237	2025-07-14 15:13:01.728284+00	7	II.   Your information and how it is processed	1	[{"added": {}}]	39	2
238	2025-07-14 15:13:48.704883+00	8	III.  Privacy and user information protection policy	1	[{"added": {}}]	39	2
239	2025-07-14 15:13:54.381114+00	8	III.  Privacy and user information protection policy	2	[{"changed": {"fields": ["MainMenu"]}}]	39	2
240	2025-07-14 15:57:00.006234+00	6	I. About us and how to contact us	1	[{"added": {}}]	41	2
241	2025-07-14 16:04:41.416601+00	7	II.   Your information and how it is processed	1	[{"added": {}}]	41	2
242	2025-07-14 16:08:03.69985+00	8	III.  Privacy and user information protection policy	1	[{"added": {}}]	41	2
243	2025-07-14 16:32:20.091863+00	9	Metrixz Verion	1	[{"added": {}}]	39	2
244	2025-07-14 16:34:10.744451+00	9	Metrixz Verion	1	[{"added": {}}]	41	2
245	2025-07-15 10:28:27.470993+00	1	1: Overview 	1	[{"added": {}}]	34	2
246	2025-07-15 10:29:51.20021+00	1	پیش بینی می کردید در 90 روز گذشته از محصولات و یا خدمات خود، چقدر بفروشید؟ 	1	[{"added": {}}]	35	2
247	2025-07-15 11:49:55.831785+00	40	user@metrixz.com	2	[{"changed": {"fields": ["First name", "Email address"]}}]	4	2
248	2025-07-15 11:50:12.347334+00	37	user@metrixz.com (email)	2	[{"changed": {"fields": ["Have subscription"]}}]	22	2
249	2025-07-15 11:52:08.812508+00	10	709081048011	2	[{"changed": {"fields": ["User", "PaidAt"]}}]	27	2
250	2025-07-15 11:52:32.967749+00	40	user@metrixz.com	2	[{"changed": {"fields": ["password"]}}]	4	2
251	2025-07-15 12:32:21.794435+00	5	23424-24242 - 	1	[{"added": {}}]	23	2
252	2025-07-15 12:33:09.719946+00	6	۴۲۴۲۴-۲۴۲۴۲۴ - 	1	[{"added": {}}]	23	2
253	2025-07-15 13:26:30.251907+00	1	پیش بینی می کردید در 90 روز گذشته از محصولات و یا خدمات خود، چقدر بفروشید؟ 	2	[]	35	2
254	2025-07-15 13:27:38.378866+00	1	I.  Types of Subscriptions	2	[{"changed": {"fields": ["Content fa"]}}]	41	2
255	2025-07-15 13:49:07.280063+00	2	۲. پیش بینی می کردید در AP روز گذشته، چند نفر مراجعه کننده داشته باشید  (اعم از اینکه از شما بخرند یا نخرند ) 	1	[{"added": {}}]	35	2
256	2025-07-15 13:51:39.70962+00	3	۳. پیش بینی می کردید در AP روز گذشته، چند نفر از محصولات یا خدمات شما خرید کنند؟ 	1	[{"added": {}}]	35	2
257	2025-07-15 13:53:43.20315+00	1	۱. پیش بینی می کردید در AP روز گذشته از محصولات و یا خدمات خود، چقدر بفروشید؟ 	2	[{"changed": {"fields": ["QuestionEn", "QuestionFa"]}}]	35	2
258	2025-07-15 13:57:36.583639+00	4	۴. در عمل در AP روز گذشته چند نفر به شما مراجعه کرده اند؟ (اعم از اینکه از شما خرید کرده اند یا خیر؟) 	1	[{"added": {}}]	35	2
259	2025-07-15 13:59:34.346851+00	5	۵. کل مبلغ فروش محصولات/خدمات شما در AP روز گذشته چقدر بوده است؟ 	1	[{"added": {}}]	35	2
260	2025-07-15 14:02:26.183889+00	6	۶. تعداد محصولات یا خدمات فروخته شده شما در AP روز گذشته چقدر بوده است؟ 	1	[{"added": {}}]	35	2
261	2025-07-15 14:04:51.244237+00	7	۷.  در Ap روز گذشته چند نفر از شما خرید قطعی داشته اند؟ 	1	[{"added": {}}]	35	2
262	2025-07-15 14:09:19.510421+00	8	۸. قبل از این بازه زمانی (AP روز گذشته) تعداد کل مشتریان شما چند نفر بوده اند؟(منظور از مشتریان افرادی است که از شما خریدِ قطعی انجام داده اند) 	1	[{"added": {}}]	35	2
263	2025-07-20 14:10:56.343802+00	2	2: Communications 	1	[{"added": {}}]	34	2
264	2025-07-20 14:13:47.746734+00	9	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق وب سایت های دیگر (web pages) چقدر بوده است؟ 	1	[{"added": {}}]	35	2
265	2025-07-20 14:31:23.97459+00	9	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق وب سایت های دیگر (web pages) چقدر بوده است؟ 	2	[{"changed": {"fields": ["TopTextEn", "TopTextFa", "HasRadio", "TextRadioEn", "TextRadioFa"]}}]	35	2
266	2025-07-20 14:33:53.284121+00	10	در Ap روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق تبلیغات گوگل  (Google Ads) چقدر بوده است؟ 	1	[{"added": {}}]	35	2
267	2025-07-20 14:45:55.365013+00	11	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق شبکه های اجتماعی دیگران(Social Media) که مالکِ آن نیستید، مانند صفحات فیس بوک، اینستاگرام یا کانال های تلگرام دیگران چقدر بوده است؟ 	1	[{"added": {}}]	35	2
268	2025-07-20 14:48:12.507985+00	12	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق مجلات، روزنامه ها، خبرگزاری ها یا آگهی های طبقه بندی شده (Press media) چقدر بوده است؟ 	1	[{"added": {}}]	35	2
269	2025-07-20 14:51:01.131752+00	13	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق تلویزیون، ماهواره و یا شبکه های ماهواره ای (TVC) چقدر بوده است؟ 	1	[{"added": {}}]	35	2
270	2025-07-20 14:53:56.378107+00	14	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق رادیو (Radio/RC) چقدر بوده است؟ 	1	[{"added": {}}]	35	2
271	2025-07-20 14:56:11.30623+00	15	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق روابط عمومی و فعالیت های آن چقدر بوده است؟ 	1	[{"added": {}}]	35	2
272	2025-07-20 15:38:02.876403+00	16	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق  هدایای تبلیغاتی(Promotional Items) چقدر بوده است؟ 	1	[{"added": {}}]	35	2
273	2025-07-20 15:41:23.120688+00	17	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق کمپین های تبلیغاتی روی بیلبوردها و تلویزیون شهری و یا فضاهای شهری (Outdoor Media) چقدر بوده است؟ 	1	[{"added": {}}]	35	2
274	2025-07-20 15:43:09.209058+00	18	در AP روز گذشته برای حضور در رویدادها (Events) و گردهمایی ها چقدر هزینه کرده اید؟ 	1	[{"added": {}}]	35	2
275	2025-07-20 15:45:04.635289+00	19	در AP روز گذشته برای برگزاری و یا اسپانسری کنفرانس ها سمینارها (Sponsorship) و یا شرکت در آنها چقدر هزینه کرده اید؟ 	1	[{"added": {}}]	35	2
276	2025-07-20 15:46:55.859144+00	20	در AP روز گذشته هزینه برگزاری کارگاههای آموزشی شما به منظور تبلیغات محصولات و خدماتتان چقدر بوده است؟ (Training/ Seminars / BTL) 	1	[{"added": {}}]	35	2
277	2025-07-20 15:49:07.015804+00	21	در AP روز گذشته برای شرکت در نمایشگاه (Fairs) چقدر هزینه کرده اید؟ 	1	[{"added": {}}]	35	2
278	2025-07-20 15:50:28.897268+00	22	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق فعالیتهای سمپلینگ (Sampling) و ارائه نمونه رایگان چقدر بوده است؟ 	1	[{"added": {}}]	35	2
279	2025-07-20 15:52:02.624036+00	23	در AP روز گذشته برای تبلیغ از طریق فضای سازمان یا فروشگاه (Indoor Media) چقدر هزینه کرده اید؟ 	1	[{"added": {}}]	35	2
280	2025-07-20 15:55:49.728927+00	24	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق سینما خانگی یا شبکه های تلویزیون اینترنتی (VOD) چقدر بوده است؟ 	1	[{"added": {}}]	35	2
281	2025-07-20 15:57:38.971969+00	25	در Ap روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طرق دیگر که در پرسش های پیشین از آنها نام برده نشده، چقدر بوده است؟ 	1	[{"added": {}}]	35	2
282	2025-07-20 16:02:47.231987+00	26	هزینه های مربوط به مدیریت و تولید محتوای وب سایت و SEO برند/ سازمان در AP روز گذشته (که از طریق برونسپاری انجام شده است) چقدر می باشد؟ 	1	[{"added": {}}]	35	2
283	2025-07-20 16:04:19.61613+00	27	هزینه های مربوط به صفحه اینستاگرام ، یوتیوب، آپارات، لینکدین، توئیتر،کانال تلگرامی و سایر شبکه های اجتماعی برند/ سازمان که مالکِ آن هستید، در AP روز گذشته که از طریق برونسپاری انجام شده است چقدر می با	1	[{"added": {}}]	35	2
284	2025-07-20 16:04:47.677109+00	26	۲. هزینه های مربوط به مدیریت و تولید محتوای وب سایت و SEO برند/ سازمان در AP روز گذشته (که از طریق برونسپاری انجام شده است) چقدر می باشد؟ 	2	[{"changed": {"fields": ["QuestionEn", "QuestionFa"]}}]	35	2
285	2025-07-20 16:05:02.660751+00	27	۳. هزینه های مربوط به صفحه اینستاگرام ، یوتیوب، آپارات، لینکدین، توئیتر،کانال تلگرامی و سایر شبکه های اجتماعی برند/ سازمان که مالکِ آن هستید، در AP روز گذشته که از طریق برونسپاری انجام شده است چقدر می	2	[{"changed": {"fields": ["QuestionEn", "QuestionFa"]}}]	35	2
286	2025-07-20 16:06:18.32904+00	27	۴. هزینه های مرتبط با مسئولیت اجتماعی (CSR) برندِ شما در AP روز گذشته چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionID", "IndexEn", "IndexFa", "QuestionEn", "QuestionFa"]}}]	35	2
287	2025-07-20 16:07:34.015767+00	27	۵.   هزینه های تحقیقات بازار و پایش رقبای برند در AP روز گذشته چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionID", "IndexEn", "IndexFa", "QuestionEn", "QuestionFa"]}}]	35	2
288	2025-07-20 16:10:17.484448+00	27	۳. هزینه های مربوط به صفحه اینستاگرام ، یوتیوب، آپارات، لینکدین، توئیتر،کانال تلگرامی و سایر شبکه های اجتماعی برند/ سازمان که مالکِ آن هستید، در AP روز گذشته (که از طریق برونسپاری انجام شده است) چقدر 	2	[{"changed": {"fields": ["QuestionID", "IndexEn", "IndexFa", "QuestionEn", "QuestionFa"]}}]	35	2
289	2025-07-20 16:11:12.49818+00	27	۴. هزینه های مرتبط با مسئولیت اجتماعی (CSR) برندِ شما در AP روز گذشته چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionID", "IndexEn", "IndexFa", "QuestionEn", "QuestionFa"]}}]	35	2
290	2025-07-20 16:12:42.617048+00	27	۳. هزینه های مربوط به صفحه اینستاگرام ، یوتیوب، آپارات، لینکدین، توئیتر،کانال تلگرامی و سایر شبکه های اجتماعی برند/ سازمان که مالکِ آن هستید، در AP روز گذشته (که از طریق برونسپاری انجام شده است) چقدر 	2	[{"changed": {"fields": ["QuestionID", "IndexEn", "IndexFa", "QuestionEn", "QuestionFa"]}}]	35	2
291	2025-07-20 16:14:01.368749+00	28	None 	1	[{"added": {}}]	35	2
292	2025-07-20 16:14:12.542563+00	28	None 	2	[{"changed": {"fields": ["Questionnaire"]}}]	35	2
293	2025-07-20 16:14:30.623321+00	28	None 	2	[]	35	2
294	2025-07-20 16:16:13.573884+00	28	None 	2	[{"changed": {"fields": ["Step"]}}]	35	2
295	2025-07-20 16:16:49.822946+00	28	۴. هزینه های مرتبط با مسئولیت اجتماعی (CSR) برندِ شما در AP روز گذشته چقدر بوده است؟ 	2	[{"changed": {"fields": ["TextRadioEn", "TextRadioFa", "QuestionEn", "QuestionFa", "QuestionType", "QuestionInsideFa", "QuestionInsideEn", "Step"]}}]	35	2
296	2025-07-20 16:18:42.81477+00	29	۵.   هزینه های تحقیقات بازار و پایش رقبای برند در AP روز گذشته چقدر بوده است؟ 	1	[{"added": {}}]	35	2
297	2025-07-20 16:24:35.373809+00	30	۶. فعالیت های آموزش، طراحی و یا مشاوره در حوزه \tفروش، بازاریابی، تبلیغات و برندسازی شما در AP روز گذشته چقدر بوده است؟ 	1	[{"added": {}}]	35	2
298	2025-07-20 16:24:45.655017+00	31	۶. فعالیت های آموزش، طراحی و یا مشاوره در حوزه \tفروش، بازاریابی، تبلیغات و برندسازی شما در AP روز گذشته چقدر بوده است؟ 	1	[{"added": {}}]	35	2
299	2025-07-20 16:27:17.636409+00	31	۷. هزینه های فعالیت های تخفیفاتِ بازاریابی و پروموشن شما در AP روز گذشته چقدر بوده است؟ 	2	[{"changed": {"fields": ["IndexEn", "IndexFa", "QuestionEn", "QuestionFa", "QuestionHelpEn", "QuestionHelpFa"]}}]	35	2
300	2025-07-20 16:28:52.855446+00	31	۸. کل هزینه های مربوط به حقوق و دستمزد، بیمه و مالیاتِ پرسنل دپارتمان فروش، بازاریابی، برندسازی و تبلیغات شما در AP روز گذشته چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionID", "IndexEn", "IndexFa", "QuestionEn", "QuestionFa"]}}]	35	2
301	2025-07-20 16:30:42.513552+00	31	۷. هزینه های فعالیت های تخفیفاتِ بازاریابی و پروموشن شما در AP روز گذشته چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionID", "IndexEn", "IndexFa", "QuestionEn", "QuestionFa"]}}]	35	2
302	2025-07-20 16:31:58.385143+00	32	۸. کل هزینه های مربوط به حقوق و دستمزد، بیمه و مالیاتِ پرسنل دپارتمان فروش، بازاریابی، برندسازی و تبلیغات شما در AP روز گذشته چقدر بوده است؟ 	1	[{"added": {}}]	35	2
303	2025-07-21 07:44:24.430907+00	3	3: points-of-sale 	1	[{"added": {}}]	34	2
304	2025-07-21 07:52:10.50906+00	33	چند فروشگاه در کشور خود دارید؟ 	1	[{"added": {}}]	35	2
305	2025-07-21 07:54:14.302163+00	34	مساحت کل فروشگاههای شما در کشور چقدر است؟ 	1	[{"added": {}}]	35	2
306	2025-07-21 07:54:36.926781+00	34	مساحت کل فروشگاههای شما در کشور چقدر است؟ 	2	[{"changed": {"fields": ["HasRadio"]}}]	35	2
307	2025-07-21 07:56:35.884837+00	35	تعداد پرسنل فروشنده در فروشگاه های داخل کشورِ شما در مدت AP روز گذشته چند نفر بوده است؟ 	1	[{"added": {}}]	35	2
308	2025-07-21 07:57:09.147841+00	34	مساحت کل فروشگاههای شما در کشور چقدر است؟ 	2	[{"changed": {"fields": ["IndexEn"]}}]	35	2
309	2025-07-21 07:59:21.076508+00	34	هزینه منابع انسانی فروش در فروشگاه های داخل کشورِ شما در AP روز گذشته چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionID", "IndexEn", "QuestionEn", "QuestionFa", "QuestionType", "QuestionInsideFa", "QuestionInsideEn", "QuestionHelpEn", "QuestionHelpFa"]}}]	35	2
310	2025-07-21 08:15:14.167317+00	35	تعداد پرسنل فروشنده در فروشگاه های داخل کشورِ شما در مدت AP روز گذشته چند نفر بوده است؟ 	3		35	2
311	2025-07-21 08:15:14.174212+00	34	هزینه منابع انسانی فروش در فروشگاه های داخل کشورِ شما در AP روز گذشته چقدر بوده است؟ 	3		35	2
312	2025-07-22 08:01:49.115392+00	1	۱. پیش بینی می کردید در AP روز گذشته از محصولات و یا خدمات خود، چقدر بفروشید؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionType", "AnswerType"]}}]	35	2
313	2025-07-22 08:02:12.508901+00	1	۱. پیش بینی می کردید در AP روز گذشته از محصولات و یا خدمات خود، چقدر بفروشید؟ 	2	[{"changed": {"fields": ["QuestionType"]}}]	35	2
314	2025-07-22 08:03:25.837473+00	1	۱. پیش بینی می کردید در AP روز گذشته از محصولات و یا خدمات خود، چقدر بفروشید؟ 	2	[]	35	2
315	2025-07-22 08:03:47.543123+00	2	۲. پیش بینی می کردید در AP روز گذشته، چند نفر مراجعه کننده داشته باشید  (اعم از اینکه از شما بخرند یا نخرند ) 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionType", "AnswerType"]}}]	35	2
316	2025-07-22 08:04:05.79458+00	3	۳. پیش بینی می کردید در AP روز گذشته، چند نفر از محصولات یا خدمات شما خرید کنند؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionType", "AnswerType"]}}]	35	2
317	2025-07-22 08:04:29.601753+00	4	۴. در عمل در AP روز گذشته چند نفر به شما مراجعه کرده اند؟ (اعم از اینکه از شما خرید کرده اند یا خیر؟) 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionType", "AnswerType"]}}]	35	2
318	2025-07-22 08:04:48.696661+00	5	۵. کل مبلغ فروش محصولات/خدمات شما در AP روز گذشته چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionType", "AnswerType"]}}]	35	2
319	2025-07-22 08:05:04.341281+00	6	۶. تعداد محصولات یا خدمات فروخته شده شما در AP روز گذشته چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionType", "AnswerType"]}}]	35	2
320	2025-07-22 08:05:18.704046+00	7	۷.  در Ap روز گذشته چند نفر از شما خرید قطعی داشته اند؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionType", "AnswerType"]}}]	35	2
321	2025-07-22 08:05:34.411025+00	8	۸. قبل از این بازه زمانی (AP روز گذشته) تعداد کل مشتریان شما چند نفر بوده اند؟(منظور از مشتریان افرادی است که از شما خریدِ قطعی انجام داده اند) 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionType", "AnswerType"]}}]	35	2
322	2025-07-22 09:44:55.472268+00	1	۱. پیش بینی می کردید در AP روز گذشته از محصولات و یا خدمات خود، چقدر بفروشید؟ 	2	[{"changed": {"fields": ["AnswerType"]}}]	35	2
323	2025-07-22 09:45:07.434217+00	2	۲. پیش بینی می کردید در AP روز گذشته، چند نفر مراجعه کننده داشته باشید  (اعم از اینکه از شما بخرند یا نخرند ) 	2	[]	35	2
324	2025-07-22 09:45:14.415211+00	3	۳. پیش بینی می کردید در AP روز گذشته، چند نفر از محصولات یا خدمات شما خرید کنند؟ 	2	[]	35	2
325	2025-07-22 09:45:27.144788+00	5	۵. کل مبلغ فروش محصولات/خدمات شما در AP روز گذشته چقدر بوده است؟ 	2	[{"changed": {"fields": ["AnswerType"]}}]	35	2
326	2025-07-22 11:23:43.384428+00	9	من در وب سایت های دیگر (به غیر از وب سایت سازمانم) تبلیغ کرده ام. 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionEn", "QuestionFa", "QuestionType", "AnswerType", "QuestionInsideFa", "QuestionInsideEn"]}}]	35	2
327	2025-07-22 12:06:22.812854+00	41	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق وب سایت های دیگر (Web Pages) چقدر بوده است؟ 	1	[{"added": {}}]	35	2
328	2025-07-22 12:07:18.669636+00	9	من در وب سایت های دیگر (به غیر از وب سایت سازمانم) تبلیغ کرده ام. 	2	[{"changed": {"fields": ["QuestionID", "TextRadioEn", "TextRadioFa"]}}]	35	2
329	2025-07-22 12:07:35.964409+00	41	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق وب سایت های دیگر (Web Pages) چقدر بوده است؟ 	2	[]	35	2
330	2025-07-22 12:09:39.965767+00	26	۲. هزینه های مربوط به مدیریت و تولید محتوای وب سایت و SEO برند/ سازمان در AP روز گذشته (که از طریق برونسپاری انجام شده است) چقدر می باشد؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionType", "AnswerType"]}}]	35	2
331	2025-07-22 12:10:47.673105+00	27	۳. هزینه های مربوط به صفحه اینستاگرام ، یوتیوب، آپارات، لینکدین، توئیتر،کانال تلگرامی و سایر شبکه های اجتماعی برند/ سازمان که مالکِ آن هستید، در AP روز گذشته (که از طریق برونسپاری انجام شده است) چقدر 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionType", "AnswerType"]}}]	35	2
332	2025-07-22 12:11:07.041817+00	28	۴. هزینه های مرتبط با مسئولیت اجتماعی (CSR) برندِ شما در AP روز گذشته چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionType", "AnswerType"]}}]	35	2
333	2025-07-22 12:11:22.66865+00	29	۵.   هزینه های تحقیقات بازار و پایش رقبای برند در AP روز گذشته چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionType", "AnswerType"]}}]	35	2
334	2025-07-22 12:11:38.571828+00	30	۶. فعالیت های آموزش، طراحی و یا مشاوره در حوزه \tفروش، بازاریابی، تبلیغات و برندسازی شما در AP روز گذشته چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionType", "AnswerType"]}}]	35	2
603	2025-08-04 12:28:18.280791+00	12	I45	1	[{"added": {}}]	28	2
606	2025-08-04 13:48:01.290775+00	15	I6	1	[{"added": {}}]	28	2
335	2025-07-22 12:11:53.625534+00	31	۷. هزینه های فعالیت های تخفیفاتِ بازاریابی و پروموشن شما در AP روز گذشته چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionType", "AnswerType"]}}]	35	2
336	2025-07-22 12:12:17.871318+00	32	۸. کل هزینه های مربوط به حقوق و دستمزد، بیمه و مالیاتِ پرسنل دپارتمان فروش، بازاریابی، برندسازی و تبلیغات شما در AP روز گذشته چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionType", "AnswerType"]}}]	35	2
337	2025-07-22 12:22:42.06566+00	9	من در وب سایت های دیگر (به غیر از وب سایت سازمانم) تبلیغ کرده ام. 	2	[]	35	2
338	2025-07-22 12:27:58.24275+00	10	در Ap روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق تبلیغات گوگل  (Google Ads) چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "TextRadioEn", "TextRadioFa", "QuestionType", "AnswerType"]}}]	35	2
339	2025-07-22 12:28:48.889966+00	10	در Ap روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق تبلیغات گوگل  (Google Ads) چقدر بوده است؟ 	2	[{"changed": {"fields": ["Dependency"]}}]	35	2
340	2025-07-22 12:29:26.175263+00	42	Google Ads 	1	[{"added": {}}]	35	2
341	2025-07-22 12:30:03.108109+00	42	Google Ads 	2	[{"changed": {"fields": ["Step"]}}]	35	2
342	2025-07-22 12:32:11.811754+00	11	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق شبکه های اجتماعی دیگران(Social Media) که مالکِ آن نیستید، مانند صفحات فیس بوک، اینستاگرام یا کانال های تلگرام دیگران چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionType", "AnswerType"]}}]	35	2
343	2025-07-22 13:53:13.406455+00	9	من در وب سایت های دیگر (به غیر از وب سایت سازمانم) تبلیغ کرده ام. 	2	[{"changed": {"fields": ["QuestionID", "TextRadioEn", "TextRadioFa", "QuestionType"]}}]	35	2
344	2025-07-22 13:53:25.535174+00	9	من در وب سایت های دیگر (به غیر از وب سایت سازمانم) تبلیغ کرده ام. 	2	[{"changed": {"fields": ["AnswerType", "QuestionInsideFa", "QuestionInsideEn"]}}]	35	2
345	2025-07-22 13:56:02.482017+00	10	در Ap روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق تبلیغات گوگل  (Google Ads) چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "TextRadioEn", "TextRadioFa", "Dependency"]}}]	35	2
346	2025-07-22 13:56:50.311968+00	11	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق شبکه های اجتماعی دیگران(Social Media) که مالکِ آن نیستید، مانند صفحات فیس بوک، اینستاگرام یا کانال های تلگرام دیگران چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position"]}}]	35	2
347	2025-07-22 13:59:09.78886+00	12	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق مجلات، روزنامه ها، خبرگزاری ها یا آگهی های طبقه بندی شده (Press media) چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionType", "AnswerType"]}}]	35	2
348	2025-07-22 13:59:36.723588+00	13	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق تلویزیون، ماهواره و یا شبکه های ماهواره ای (TVC) چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionType", "AnswerType"]}}]	35	2
349	2025-07-22 14:00:10.257925+00	14	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق رادیو (Radio/RC) چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionType", "AnswerType"]}}]	35	2
350	2025-07-22 14:03:16.159738+00	16	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق  هدایای تبلیغاتی(Promotional Items) چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionType", "AnswerType"]}}]	35	2
351	2025-07-22 14:04:24.310695+00	17	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق کمپین های تبلیغاتی روی بیلبوردها و تلویزیون شهری و یا فضاهای شهری (Outdoor Media) چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionType", "AnswerType"]}}]	35	2
352	2025-07-22 14:05:54.389316+00	21	در AP روز گذشته برای شرکت در نمایشگاه (Fairs) چقدر هزینه کرده اید؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionType", "AnswerType"]}}]	35	2
353	2025-07-22 14:06:11.633285+00	11	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق شبکه های اجتماعی دیگران(Social Media) که مالکِ آن نیستید، مانند صفحات فیس بوک، اینستاگرام یا کانال های تلگرام دیگران چقدر بوده است؟ 	2	[]	35	2
354	2025-07-22 14:06:37.517129+00	15	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق روابط عمومی و فعالیت های آن چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionType", "AnswerType"]}}]	35	2
355	2025-07-22 14:07:06.911638+00	18	در AP روز گذشته برای حضور در رویدادها (Events) و گردهمایی ها چقدر هزینه کرده اید؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionType", "AnswerType"]}}]	35	2
356	2025-07-22 14:07:46.246312+00	25	در Ap روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طرق دیگر که در پرسش های پیشین از آنها نام برده نشده، چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionType", "AnswerType"]}}]	35	2
357	2025-07-22 14:08:30.505928+00	24	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق سینما خانگی یا شبکه های تلویزیون اینترنتی (VOD) چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionType", "AnswerType"]}}]	35	2
358	2025-07-22 14:08:48.957618+00	23	در AP روز گذشته برای تبلیغ از طریق فضای سازمان یا فروشگاه (Indoor Media) چقدر هزینه کرده اید؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionType", "AnswerType"]}}]	35	2
359	2025-07-22 14:09:05.843043+00	20	در AP روز گذشته هزینه برگزاری کارگاههای آموزشی شما به منظور تبلیغات محصولات و خدماتتان چقدر بوده است؟ (Training/ Seminars / BTL) 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionType", "AnswerType"]}}]	35	2
360	2025-07-22 14:16:26.678166+00	9	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق وب سایت های دیگر (Web Pages) چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionEn", "QuestionFa"]}}]	35	2
361	2025-07-22 14:16:34.225125+00	42	Google Ads 	3		35	2
362	2025-07-22 14:16:34.227375+00	41	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق وب سایت های دیگر (Web Pages) چقدر بوده است؟ 	3		35	2
363	2025-07-22 14:18:10.1737+00	43	۱. آیا شما در کشور خود فروشگاه فیزیکی دارید 	1	[{"added": {}}]	35	2
364	2025-07-22 14:20:03.54207+00	33	چند فروشگاه در کشور خود دارید؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionType", "AnswerType", "Dependency"]}}]	35	2
365	2025-07-22 14:21:13.282915+00	43	۱. آیا شما در کشور خود فروشگاه فیزیکی دارید 	2	[{"changed": {"fields": ["Step"]}}]	35	2
366	2025-07-22 14:21:19.595691+00	33	چند فروشگاه در کشور خود دارید؟ 	2	[]	35	2
367	2025-07-22 14:24:19.490343+00	44	مساحت کل فروشگاههای شما در کشور چقدر است؟ 	1	[{"added": {}}]	35	2
368	2025-07-22 14:24:40.453254+00	43	۱. آیا شما در کشور خود فروشگاه فیزیکی دارید 	2	[]	35	2
369	2025-07-22 14:24:51.530679+00	44	مساحت کل فروشگاههای شما در کشور چقدر است؟ 	2	[{"changed": {"fields": ["Dependency"]}}]	35	2
370	2025-07-22 14:27:21.616439+00	43	۱. آیا شما در کشور خود فروشگاه فیزیکی دارید 	2	[]	35	2
371	2025-07-22 14:45:29.723588+00	4	4: System Capacity 	1	[{"added": {}}]	34	2
372	2025-07-22 14:47:38.793769+00	45	آیا در سازمانِ شما همزمان با هم شمارِ زیادی از مذاکراتِ فروش در جریان است که هنوز به نقطه خرید و یا پایان مذاکره نرسیده است؟ 	1	[{"added": {}}]	35	2
373	2025-07-22 14:48:47.237283+00	46	فکر می کنید چند درصد از این مذاکرات به فروش نهایی می رسند؟ 	1	[{"added": {}}]	35	2
374	2025-07-22 14:51:55.736404+00	45	آیا در سازمانِ شما همزمان با هم شمارِ زیادی از مذاکراتِ فروش در جریان است که هنوز به نقطه خرید و یا پایان مذاکره نرسیده است؟ 	2	[{"changed": {"fields": ["QuestionID"]}}]	35	2
375	2025-07-22 14:52:02.655563+00	46	فکر می کنید چند درصد از این مذاکرات به فروش نهایی می رسند؟ 	2	[{"changed": {"fields": ["QuestionID"]}}]	35	2
376	2025-07-22 14:53:39.824185+00	47	آیا ظرفیتِ تحویلِ کالا/خدماتِ شما، بسیار بیشتر از آنچه هست، که در حالِ حاضر اجرایی می شود؟ 	1	[{"added": {}}]	35	2
377	2025-07-22 14:54:41.790302+00	48	با چند درصد از ظرفیتِ تحویلِ خود مشغول به فعالیت هستید؟ 	1	[{"added": {}}]	35	2
378	2025-07-22 14:55:10.140233+00	47	۲. آیا ظرفیتِ تحویلِ کالا/خدماتِ شما، بسیار بیشتر از آنچه هست، که در حالِ حاضر اجرایی می شود؟ 	2	[{"changed": {"fields": ["QuestionEn", "QuestionFa"]}}]	35	2
379	2025-07-22 14:55:32.396257+00	45	۱. آیا در سازمانِ شما همزمان با هم شمارِ زیادی از مذاکراتِ فروش در جریان است که هنوز به نقطه خرید و یا پایان مذاکره نرسیده است؟ 	2	[{"changed": {"fields": ["QuestionEn", "QuestionFa", "AnswerType"]}}]	35	2
380	2025-07-22 14:59:03.487082+00	49	۳. میزان ریالیِ فروشِ شما در SP روز گذشته چقدر باید باشد تا به نقطه سر به سر رسیده باشید (ضرر نکرده باشید) 	1	[{"added": {}}]	35	2
381	2025-07-22 15:00:36.033144+00	50	۴. هزینه فعالیت های تحقیق و توسعه (R&D) و نوآوری شما در  AP گذشته چقدر بوده است؟ 	1	[{"added": {}}]	35	2
382	2025-07-22 15:01:19.145593+00	49	۳. میزان ریالیِ فروشِ شما در SP روز گذشته چقدر باید باشد تا به نقطه سر به سر رسیده باشید (ضرر نکرده باشید) 	2	[{"changed": {"fields": ["QuestionHelpEn", "QuestionHelpFa"]}}]	35	2
383	2025-07-22 15:20:45.778864+00	5	5: Sales Process 	1	[{"added": {}}]	34	2
384	2025-07-22 15:25:33.472589+00	51	1. How many new people did you meet in the past SP days? 	1	[{"added": {}}]	35	2
385	2025-07-22 15:25:53.978199+00	51	۱. تعداد افراد جدیدی که در SP روز گذشته با شما آشن 	2	[{"changed": {"fields": ["QuestionEn", "QuestionFa", "QuestionType"]}}]	35	2
386	2025-07-22 15:26:18.50692+00	51	۱. تعداد افراد جدیدی که در SP روز گذشته با شما آشنا شده اند چند نفر است؟ 	2	[{"changed": {"fields": ["QuestionFa"]}}]	35	2
387	2025-07-22 15:27:43.808342+00	52	۲. با چند نفر از افراد جدیدی که در SP روز گذشته با آنها آشنا شده اید، در همین بازه زمانی، وارد مذاکره و گفتگوهای اولیه فروش شده اید 	1	[{"added": {}}]	35	2
388	2025-07-22 15:30:17.932096+00	53	۳. چند نفر از افراد جدیدی که در SP روز گذشته با آنها واردِ مذاکره فروش شده اید (اعم از اینکه از شما خرید کرده باشند یا اینکه از شما خرید نکرده باشن) تا پای خریدِ کالا/ خدماتِ شما پیش رفته اند؟ 	1	[{"added": {}}]	35	2
389	2025-07-22 15:31:46.280225+00	54	۴. چند نفر از افراد جدیدی که در SP روز گذشته با آنها وارد مذاکره فروش شده اید و تا پای خرید آمده اند، در آخرین لحظات، از خرید منصرف شده اند و مذاکره را ترک کرده اند؟ 	1	[{"added": {}}]	35	2
390	2025-07-22 15:33:12.86088+00	55	۵. از تمامی افراد جدیدی که در SP روز گذشته با آنها وارد مذاکره فروش شده اید، چند نفر در این بازه زمانی، خرید خود را رزرو کرده و به شما بیعانه و یا پیش پرداخت داده اند و یا خرید قطعی کرده اند؟ 	1	[{"added": {}}]	35	2
391	2025-07-22 15:33:27.90942+00	54	۴. چند نفر از افراد جدیدی که در SP روز گذشته با آنها وارد مذاکره فروش شده اید و تا پای خرید آمده اند، در آخرین لحظات، از خرید منصرف شده اند و مذاکره را ترک کرده اند؟ 	2	[{"changed": {"fields": ["QuestionHelpEn", "QuestionHelpFa"]}}]	35	2
392	2025-07-22 15:34:58.64575+00	56	۶. چند نفر از متقاضیان و یا مشتریانِ جدیدِ شما در SP روز گذشته، توسط دیگر مشتریانتان و یا مشتریان قبلی به شما معرفی شدند؟ 	1	[{"added": {}}]	35	2
460	2025-07-31 06:49:10.303795+00	85	تعداد پرسنل فروشنده در فروشگاه های خارج کشورِ شما در مدت AP روز گذشته چند نفر بوده است؟ 	2	[{"changed": {"fields": ["AnswerType", "QuestionInsideFa", "QuestionInsideEn", "Step", "Dependency"]}}]	35	2
393	2025-07-22 15:36:09.166075+00	57	۷. احتمال می دهید چند درصد از مشتریانی که در SP روز گذشته با آنها مذاکره کرده اید، اما مذاکراتِ شما به خرید نرسیده است، در آینده از شما خرید کنند؟ 	1	[{"added": {}}]	35	2
394	2025-07-22 15:37:09.302062+00	58	۸. از کدام شیوه های زیر، مشتریانتان با شما ارتباط برقرار می کنند؟ 	1	[{"added": {}}]	35	2
395	2025-07-29 05:53:32.067207+00	59	تعداد پرسنل فروشنده در فروشگاه های داخل کشورِ شما در مدت AP روز گذشته چند نفر بوده است؟ 	1	[{"added": {}}]	35	2
396	2025-07-29 05:54:08.612466+00	60	هزینه منابع انسانی فروش در فروشگاه های داخل کشورِ شما در AP روز گذشته چقدر بوده است؟ 	1	[{"added": {}}]	35	2
397	2025-07-29 05:55:14.164685+00	60	هزینه منابع انسانی فروش در فروشگاه های داخل کشورِ شما در AP روز گذشته چقدر بوده است؟ 	2	[{"changed": {"fields": ["IndexEn", "QuestionEn", "AnswerType", "QuestionInsideFa", "QuestionInsideEn"]}}]	35	2
398	2025-07-29 05:56:27.191689+00	60	هزینه اجاره فروشگاه / فروشگاه های شما در داخلِ کشور در AP روز گذشته چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionID", "QuestionNumber", "Position", "QuestionEn", "QuestionFa"]}}]	35	2
399	2025-07-29 05:57:10.481142+00	61	هزینه منابع انسانی فروش در فروشگاه های داخل کشورِ شما در AP روز گذشته چقدر بوده است؟ 	1	[{"added": {}}]	35	2
400	2025-07-29 05:58:43.886665+00	62	هزینه جاری فروشگاه/ فروشگاه های شما (غیر از هزینه مربوط به منابع انسانی و اجاره) در داخل کشور در AP روز گذشته چقدر بوده است؟ 	1	[{"added": {}}]	35	2
401	2025-07-29 06:00:12.668489+00	63	جمع درآمدی که از طریق فروشگاههای داخل کشورِ خود در AP روز گذشته بدست آوردید چقدر بوده است؟ 	1	[{"added": {}}]	35	2
402	2025-07-29 06:01:12.13691+00	61	هزینه منابع انسانی فروش در فروشگاه های داخل کشورِ شما در AP روز گذشته چقدر بوده است؟ 	2	[{"changed": {"fields": ["AnswerType", "QuestionInsideFa", "QuestionInsideEn"]}}]	35	2
403	2025-07-29 06:02:07.601287+00	43	۱. آیا شما در کشور خود فروشگاه فیزیکی دارید 	2	[]	35	2
404	2025-07-29 06:03:45.340131+00	43	۲. آیا شما در خارج از کشور خود فروشگاه فیزیکی دارید 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionEn", "QuestionFa"]}}]	35	2
405	2025-07-29 06:04:36.943826+00	43	۱. آیا شما در کشور خود فروشگاه فیزیکی دارید 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionEn", "QuestionFa"]}}]	35	2
406	2025-07-29 06:05:01.463192+00	43	۱. آیا شما در کشور خود فروشگاه فیزیکی دارید 	2	[]	35	2
407	2025-07-29 06:05:41.153567+00	64	۱. آیا شما در خارح از کشور فروشگاه فیزیکی دارید 	1	[{"added": {}}]	35	2
408	2025-07-29 06:05:49.32244+00	64	۲. آیا شما در خارح از کشور فروشگاه فیزیکی دارید 	2	[{"changed": {"fields": ["QuestionFa"]}}]	35	2
409	2025-07-29 06:06:20.234091+00	64	۲. آیا شما در خارج از کشور فروشگاه فیزیکی دارید 	2	[{"changed": {"fields": ["QuestionFa"]}}]	35	2
410	2025-07-29 07:03:55.866292+00	63	جمع درآمدی که از طریق فروشگاههای داخل کشورِ خود در AP روز گذشته بدست آوردید چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionID"]}}]	35	2
411	2025-07-30 12:14:43.640261+00	7	۷.  در AP روز گذشته چند نفر از شما خرید قطعی داشته اند؟ 	2	[{"changed": {"fields": ["QuestionFa"]}}]	35	2
412	2025-07-30 12:16:46.137468+00	65	۱. در AP روز روز گذشته، در کدامیک از فضاهای زیر تبلیغ کرده اید؟ 	1	[{"added": {}}]	35	2
413	2025-07-30 12:17:34.735436+00	9	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق وب سایت های دیگر (Web Pages) چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "Dependency"]}}]	35	2
414	2025-07-30 12:19:18.498078+00	66	من در وب سایت های دیگر (به غیر از وب سایت سازمانم) تبلیغ کرده ام. 	1	[{"added": {}}]	35	2
415	2025-07-30 12:20:37.090578+00	67	Google Ads 	1	[{"added": {}}]	35	2
416	2025-07-30 12:20:40.432151+00	10	در Ap روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق تبلیغات گوگل  (Google Ads) چقدر بوده است؟ 	2	[{"changed": {"fields": ["Position", "Dependency"]}}]	35	2
417	2025-07-30 12:21:41.517783+00	67	Google Ads 	2	[{"changed": {"fields": ["QuestionType", "AnswerType"]}}]	35	2
418	2025-07-30 12:21:49.884051+00	67	Google Ads 	2	[{"changed": {"fields": ["AnswerType"]}}]	35	2
419	2025-07-30 12:22:48.103361+00	68	من در صفحات فیس بوک، اینستاگرام یا کانال های تلگرام دیگران تبلیغ کرده ام 	1	[{"added": {}}]	35	2
420	2025-07-30 12:23:04.62148+00	11	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق شبکه های اجتماعی دیگران(Social Media) که مالکِ آن نیستید، مانند صفحات فیس بوک، اینستاگرام یا کانال های تلگرام دیگران چقدر بوده است؟ 	2	[{"changed": {"fields": ["Position"]}}]	35	2
421	2025-07-30 12:23:59.93965+00	69	من در مجلات روزنامه ها یا خبرگزاری ها تبلیغ کرده ام و یا کتاب یا مقاله در راستای تبلیغ کسب و کارم نوشته ام 	1	[{"added": {}}]	35	2
422	2025-07-30 12:24:06.026227+00	12	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق مجلات، روزنامه ها، خبرگزاری ها یا آگهی های طبقه بندی شده (Press media) چقدر بوده است؟ 	2	[{"changed": {"fields": ["Dependency"]}}]	35	2
423	2025-07-30 12:24:19.734926+00	11	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق شبکه های اجتماعی دیگران(Social Media) که مالکِ آن نیستید، مانند صفحات فیس بوک، اینستاگرام یا کانال های تلگرام دیگران چقدر بوده است؟ 	2	[{"changed": {"fields": ["Dependency"]}}]	35	2
424	2025-07-30 12:24:42.933388+00	12	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق مجلات، روزنامه ها، خبرگزاری ها یا آگهی های طبقه بندی شده (Press media) چقدر بوده است؟ 	2	[{"changed": {"fields": ["Position"]}}]	35	2
425	2025-07-30 12:25:36.893116+00	70	من در تلویزیون ماهواره یا شبکه های ماهواره ای (TVC) تبلیغ کرده ام 	1	[{"added": {}}]	35	2
599	2025-08-04 10:47:47.155389+00	4	I46	2	[{"changed": {"fields": ["Name"]}}]	28	2
426	2025-07-30 12:25:50.788161+00	13	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق تلویزیون، ماهواره و یا شبکه های ماهواره ای (TVC) چقدر بوده است؟ 	2	[{"changed": {"fields": ["Position", "Dependency"]}}]	35	2
427	2025-07-30 12:27:24.439584+00	71	من در رادیو (ًRadio,RC) تبلیغ کرده ام 	1	[{"added": {}}]	35	2
428	2025-07-30 12:27:34.26186+00	14	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق رادیو (Radio/RC) چقدر بوده است؟ 	2	[{"changed": {"fields": ["Position", "Step"]}}]	35	2
429	2025-07-30 12:28:14.78332+00	72	من از طریق کمپین های روابط عمومی (PR) تبلیغ کرده ام 	1	[{"added": {}}]	35	2
430	2025-07-30 12:28:24.905143+00	15	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق روابط عمومی و فعالیت های آن چقدر بوده است؟ 	2	[{"changed": {"fields": ["Position", "Dependency"]}}]	35	2
431	2025-07-30 12:29:29.22987+00	73	من از طریق هدایای تبلیغاتی تبلیغ کرده ام 	1	[{"added": {}}]	35	2
432	2025-07-30 12:29:33.104643+00	16	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق  هدایای تبلیغاتی(Promotional Items) چقدر بوده است؟ 	2	[{"changed": {"fields": ["Position", "Dependency"]}}]	35	2
433	2025-07-30 12:30:32.019711+00	74	کمپین های تبلیغاتی روی بیلبوردها و فضاهای شهری انجام داده ام 	1	[{"added": {}}]	35	2
434	2025-07-30 12:30:36.114323+00	17	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق کمپین های تبلیغاتی روی بیلبوردها و تلویزیون شهری و یا فضاهای شهری (Outdoor Media) چقدر بوده است؟ 	2	[{"changed": {"fields": ["Position", "Dependency"]}}]	35	2
435	2025-07-30 12:31:49.473319+00	75	من رویدادهایی ترتیب داده ام و گردهمایی هایی برگزار کرده ام 	1	[{"added": {}}]	35	2
436	2025-07-30 12:32:10.178417+00	18	در AP روز گذشته برای حضور در رویدادها (Events) و گردهمایی ها چقدر هزینه کرده اید؟ 	2	[{"changed": {"fields": ["Position", "Dependency"]}}]	35	2
437	2025-07-30 12:33:27.782678+00	76	برگزار کننده یا اسپانسر کنفرانس ها، همایش ها و سمینارها بوده ام و یا در آنها محصولات و خدماتم را معرفی کرده ام 	1	[{"added": {}}]	35	2
438	2025-07-30 12:34:38.50396+00	19	در AP روز گذشته برای برگزاری و یا اسپانسری کنفرانس ها سمینارها (Sponsorship) و یا شرکت در آنها چقدر هزینه کرده اید؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "Dependency"]}}]	35	2
439	2025-07-30 12:35:44.199827+00	77	برای معرفی محصولات و خدماتم کارگاه های آموزشی برگزار کرده ام 	1	[{"added": {}}]	35	2
440	2025-07-30 12:35:53.593117+00	20	در AP روز گذشته هزینه برگزاری کارگاههای آموزشی شما به منظور تبلیغات محصولات و خدماتتان چقدر بوده است؟ (Training/ Seminars / BTL) 	2	[{"changed": {"fields": ["Position", "Dependency"]}}]	35	2
441	2025-07-30 12:36:49.005509+00	78	در نمایشگاه ها شرکت کرده ام 	1	[{"added": {}}]	35	2
442	2025-07-30 12:36:56.601029+00	21	در AP روز گذشته برای شرکت در نمایشگاه (Fairs) چقدر هزینه کرده اید؟ 	2	[{"changed": {"fields": ["Position", "Dependency"]}}]	35	2
443	2025-07-30 12:37:55.597724+00	79	محصولات و خدمات خود را بوسیله فعالیت های سمپلینگ معرفی و تبلیغ کرده ام 	1	[{"added": {}}]	35	2
444	2025-07-30 12:38:34.625266+00	22	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق فعالیتهای سمپلینگ (Sampling) و ارائه نمونه رایگان چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "Dependency"]}}]	35	2
445	2025-07-30 12:39:26.808043+00	80	در فضای سازمان و یا فروشگاهم تبلیغ کرده ام 	1	[{"added": {}}]	35	2
446	2025-07-30 12:39:30.819208+00	23	در AP روز گذشته برای تبلیغ از طریق فضای سازمان یا فروشگاه (Indoor Media) چقدر هزینه کرده اید؟ 	2	[{"changed": {"fields": ["Position", "Dependency"]}}]	35	2
447	2025-07-30 12:40:18.639187+00	81	در تلویزیون و یا سینما خانگی یا شبکه های تلویزیون اینترنتی تبلیغ کرده ام 	1	[{"added": {}}]	35	2
448	2025-07-30 12:40:23.363861+00	24	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق سینما خانگی یا شبکه های تلویزیون اینترنتی (VOD) چقدر بوده است؟ 	2	[{"changed": {"fields": ["Position", "Dependency"]}}]	35	2
449	2025-07-30 12:41:10.446069+00	82	از طرق دیگری (به غیر از مواردی که در بالا عنوان شد) به معرفی محصولات و یا خدماتِ خود پرداخته ام 	1	[{"added": {}}]	35	2
450	2025-07-30 12:41:13.729671+00	25	در Ap روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طرق دیگر که در پرسش های پیشین از آنها نام برده نشده، چقدر بوده است؟ 	2	[{"changed": {"fields": ["Position", "Dependency"]}}]	35	2
451	2025-07-30 12:41:51.250104+00	65	۱. در AP روز گذشته، در کدامیک از فضاهای زیر تبلیغ کرده اید؟ 	2	[{"changed": {"fields": ["QuestionFa"]}}]	35	2
452	2025-07-30 12:44:33.592763+00	14	در AP روز گذشته هزینه تبلیغات محصولات و یا خدمات شما از طریق رادیو (Radio/RC) چقدر بوده است؟ 	2	[{"changed": {"fields": ["Step", "Dependency"]}}]	35	2
453	2025-07-31 06:36:23.627068+00	43	۱. آیا شما در کشور خود فروشگاه فیزیکی دارید 	2	[{"changed": {"fields": ["AnswerType"]}}]	35	2
454	2025-07-31 06:43:44.215719+00	64	۲. آیا شما در خارج از کشور فروشگاه فیزیکی دارید 	2	[{"changed": {"fields": ["AnswerType"]}}]	35	2
455	2025-07-31 06:45:53.162931+00	83	چند فروشگاه در خارج از کشور دارید؟ 	1	[{"added": {}}]	35	2
456	2025-07-31 06:46:01.024066+00	83	چند فروشگاه در خارج از کشور دارید؟ 	2	[]	35	2
457	2025-07-31 06:46:17.648275+00	83	چند فروشگاه در خارج از کشور دارید؟ 	2	[]	35	2
458	2025-07-31 06:47:44.552933+00	84	مساحت کل فروشگاههای شما در خارج از کشور چقدر است؟ 	1	[{"added": {}}]	35	2
459	2025-07-31 06:48:51.482834+00	85	تعداد پرسنل فروشنده در فروشگاه های خارج کشورِ شما در مدت AP روز گذشته چند نفر بوده است؟ 	1	[{"added": {}}]	35	2
600	2025-08-04 10:48:30.239564+00	3	I44	2	[{"changed": {"fields": ["Name"]}}]	28	2
604	2025-08-04 12:32:23.159566+00	13	I13	1	[{"added": {}}]	28	2
461	2025-07-31 06:51:01.984213+00	86	هزینه منابع انسانی فروش در فروشگاه های خارج کشورِ شما در AP روز گذشته چقدر بوده است؟ 	1	[{"added": {}}]	35	2
462	2025-07-31 06:52:09.602415+00	87	هزینه اجاره فروشگاه / فروشگاه های شما در خارج کشور در AP روز گذشته چقدر بوده است؟ 	1	[{"added": {}}]	35	2
463	2025-07-31 06:53:53.45355+00	88	هزینه جاری فروشگاه/ فروشگاه های شما (غیر از هزینه مربوط به منابع انسانی و اجاره) در خارج کشور در AP روز گذشته چقدر بوده است؟ 	1	[{"added": {}}]	35	2
464	2025-07-31 06:55:31.91344+00	89	جمع درآمدی که از طریق فروشگاههای خارج کشورِ خود در AP روز گذشته بدست آوردید چقدر بوده است؟ 	1	[{"added": {}}]	35	2
465	2025-07-31 06:56:05.06264+00	86	هزینه منابع انسانی فروش در فروشگاه های خارج کشورِ شما در AP روز گذشته چقدر بوده است؟ 	2	[{"changed": {"fields": ["AnswerType"]}}]	35	2
466	2025-07-31 06:56:14.929649+00	87	هزینه اجاره فروشگاه / فروشگاه های شما در خارج کشور در AP روز گذشته چقدر بوده است؟ 	2	[{"changed": {"fields": ["AnswerType"]}}]	35	2
467	2025-07-31 06:56:21.338512+00	88	هزینه جاری فروشگاه/ فروشگاه های شما (غیر از هزینه مربوط به منابع انسانی و اجاره) در خارج کشور در AP روز گذشته چقدر بوده است؟ 	2	[]	35	2
468	2025-07-31 06:56:27.15163+00	89	جمع درآمدی که از طریق فروشگاههای خارج کشورِ خود در AP روز گذشته بدست آوردید چقدر بوده است؟ 	2	[]	35	2
469	2025-07-31 06:56:48.233537+00	89	جمع درآمدی که از طریق فروشگاههای خارج کشورِ خود در AP روز گذشته بدست آوردید چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionID"]}}]	35	2
470	2025-07-31 06:56:54.644387+00	89	جمع درآمدی که از طریق فروشگاههای خارج کشورِ خود در AP روز گذشته بدست آوردید چقدر بوده است؟ 	2	[]	35	2
471	2025-07-31 06:58:31.465461+00	90	آیا نمایشگاه دائمی برای فروش محصولات خود در کشور دارید؟ 	1	[{"added": {}}]	35	2
472	2025-07-31 07:00:36.639628+00	91	چند نمایشگاه دائمی در کشور خود دارید؟ 	1	[{"added": {}}]	35	2
473	2025-07-31 07:00:54.20193+00	90	۲. آیا نمایشگاه دائمی برای فروش محصولات خود در کشور دارید؟ 	2	[{"changed": {"fields": ["QuestionEn", "QuestionFa"]}}]	35	2
474	2025-07-31 07:01:48.773212+00	92	مساحت کل نمایشگاههای دائمی شما در کشور چقدر است؟ 	1	[{"added": {}}]	35	2
475	2025-07-31 07:02:55.536847+00	93	در AP روز گذشته در نمایشگاه های دائمی خود در داخل کشور، چند پرسنل فروش و بازاریابی داشته اید؟ 	1	[{"added": {}}]	35	2
476	2025-07-31 07:51:09.159415+00	94	هزینه منابع انسانی فروش، بازاریابی و یا پرزنت کننده محصولات/ خدمات شما در نمایشگاه های دائمی تان در داخلِ کشور، در AP روز گذشته چقدر بوده است؟ 	1	[{"added": {}}]	35	2
477	2025-07-31 07:52:33.526994+00	95	هزینه اجاره نمایشگاه دائمی شما در خارج از کشور، در AP روز گذشته چقدر بوده است؟ 	1	[{"added": {}}]	35	2
478	2025-07-31 07:53:38.116391+00	96	هزینه های جاری نمایشگاه دائمیِ شما(غیر از هزینه مربوط به منابع انسانی و اجاره) در داخلِ کشور، در AP روز گذشته چقدر بوده است؟ 	1	[{"added": {}}]	35	2
479	2025-07-31 07:55:30.759775+00	97	جمع درآمدی که از طریق نمایشگاه های دائمی داخل کشورِ خود در AP روز گذشته بدست آوردید چقدر بوده است؟ 	1	[{"added": {}}]	35	2
480	2025-07-31 07:56:59.147386+00	98	۴. آیا نمایشگاه دائمی برای فروش محصولات در خارج از کشور خود دارید؟ 	1	[{"added": {}}]	35	2
481	2025-07-31 07:57:12.771954+00	90	۳. آیا نمایشگاه دائمی برای فروش محصولات خود در کشور دارید؟ 	2	[{"changed": {"fields": ["QuestionEn", "QuestionFa"]}}]	35	2
482	2025-07-31 07:58:35.097762+00	99	کل فضای نمایشگاه های دائمی شما در خارج از کشور چند متر است؟ 	1	[{"added": {}}]	35	2
483	2025-07-31 07:59:31.133101+00	100	در مدت AP روز گذشته، در نمایشگاه های دائمی خود در خارج از کشور، چند پرسنل فروش و بازاریابی داشته اید؟ 	1	[{"added": {}}]	35	2
484	2025-07-31 08:00:27.789281+00	101	هزینه منابع انسانی فروش، بازاریابی و یا پرزنت کننده محصولات/ خدمات شما در نمایشگاه های دائمی تان در خارج از کشور در AP روز گذشته چقدر بوده است؟ 	1	[{"added": {}}]	35	2
485	2025-07-31 08:01:25.740399+00	102	هزینه اجاره نمایشگاه دائمی شما در خارج از کشور، در AP روز گذشته چقدر بوده است؟ 	1	[{"added": {}}]	35	2
486	2025-07-31 08:02:39.225105+00	103	هزینه های جاری نمایشگاه دائمیِ شما در خارج از کشور(غیر از هزینه مربوط به منابع انسانی و اجاره) در AP روز گذشته چقدر بوده است؟ 	1	[{"added": {}}]	35	2
487	2025-07-31 08:03:33.20718+00	104	جمع درآمدی که از طریق نمایشگاه های دائمی خارج کشورِ خود در AP گذشته بدست آوردید چقدر بوده است؟ 	1	[{"added": {}}]	35	2
488	2025-07-31 08:05:41.466887+00	105	۵. آیا شما دارای دفاتر استانی و یا شعب (غیر فروشگاهی) در سراسر کشور هستید؟ 	1	[{"added": {}}]	35	2
489	2025-07-31 08:07:00.920417+00	106	در بازه زمانی AP گذشته، چند دفتر استانی و یا شعبه در سراسر کشور داشته اید؟ 	1	[{"added": {}}]	35	2
490	2025-07-31 08:07:51.755345+00	107	مجموع متراژ دفاتر استانی و یا شعب شما در سراسر کشور چقدر است؟ 	1	[{"added": {}}]	35	2
491	2025-07-31 08:08:55.271683+00	108	مجموع پرسنل بازاریابی و فروش در این دفاتر در AP روز گذشته چقدر بوده است؟ 	1	[{"added": {}}]	35	2
492	2025-07-31 08:10:07.238488+00	109	هزینه منابع انسانی فروش و بازاریابی در دفاتر استانی و یا شعب شما در مدت AP روز گذشته چقدر بوده است؟ 	1	[{"added": {}}]	35	2
493	2025-07-31 08:10:57.918464+00	110	هزینه اجاره دفاترِ استانی شما در AP روز گذشته چقدر بوده است؟ 	1	[{"added": {}}]	35	2
494	2025-07-31 08:12:55.768002+00	110	هزینه اجاره دفاترِ استانی شما در AP روز گذشته چقدر بوده است؟ 	2	[]	35	2
601	2025-08-04 12:19:28.79079+00	6	I10	2	[{"changed": {"fields": ["Name"]}}]	28	2
495	2025-07-31 08:14:15.64472+00	111	هزینه های جاری این دفاتر،(غیر از هزینه مربوط به منابع انسانی و اجاره)در AP روز گذشته چقدر بوده است؟ 	1	[{"added": {}}]	35	2
496	2025-07-31 08:14:22.27647+00	110	هزینه اجاره دفاترِ استانی شما در AP روز گذشته چقدر بوده است؟ 	2	[]	35	2
497	2025-07-31 08:14:31.381088+00	111	هزینه های جاری این دفاتر،(غیر از هزینه مربوط به منابع انسانی و اجاره)در AP روز گذشته چقدر بوده است؟ 	2	[]	35	2
498	2025-07-31 08:15:10.973904+00	111	هزینه های جاری این دفاتر،(غیر از هزینه مربوط به منابع انسانی و اجاره)در AP روز گذشته چقدر بوده است؟ 	2	[]	35	2
499	2025-07-31 08:18:13.204038+00	112	۵.آیا دارای نماینده فروش (انحصاری و غیرانحصاری) در داخل کشور هستید؟ 	1	[{"added": {}}]	35	2
500	2025-07-31 08:19:56.352371+00	113	در داخلِ کشور، چند نماینده فروش دارید؟ 	1	[{"added": {}}]	35	2
501	2025-07-31 08:20:12.313109+00	113	در داخلِ کشور، چند نماینده فروش دارید؟ 	2	[]	35	2
502	2025-07-31 08:20:21.793469+00	113	در داخلِ کشور، چند نماینده فروش دارید؟ 	2	[]	35	2
503	2025-07-31 08:21:19.037322+00	114	جمع درآمدی که از طریق نمایندگی های فروشِ خود در داخل کشور در AP روز گذشته بدست آوردید چقدر بوده است؟ 	1	[{"added": {}}]	35	2
504	2025-07-31 08:22:53.459964+00	115	۷. آیا دارای نماینده فروش (انحصاری و غیرانحصاری) در خارج از کشور هستید؟ 	1	[{"added": {}}]	35	2
505	2025-07-31 08:23:23.016582+00	115	۶. آیا دارای نماینده فروش (انحصاری و غیرانحصاری) در خارج از کشور هستید؟ 	2	[{"changed": {"fields": ["QuestionEn", "QuestionFa"]}}]	35	2
506	2025-07-31 08:23:40.224656+00	115	۶. آیا دارای نماینده فروش (انحصاری و غیرانحصاری) در خارج از کشور هستید؟ 	2	[]	35	2
507	2025-07-31 08:24:45.380257+00	116	در خارج از کشور، چند نماینده فروش دارید؟ 	1	[{"added": {}}]	35	2
508	2025-07-31 08:25:02.852712+00	115	۶. آیا دارای نماینده فروش (انحصاری و غیرانحصاری) در خارج از کشور هستید؟ 	2	[]	35	2
509	2025-07-31 08:26:13.884893+00	117	جمع درآمدی که از طریق نمایندگی های فروشِ خود در خارج کشور در AP روز گذشته بدست آوردید چقدر بوده است؟ 	1	[{"added": {}}]	35	2
510	2025-07-31 08:26:19.686037+00	116	در خارج از کشور، چند نماینده فروش دارید؟ 	2	[]	35	2
511	2025-07-31 08:26:28.911189+00	117	جمع درآمدی که از طریق نمایندگی های فروشِ خود در خارج کشور در AP روز گذشته بدست آوردید چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position"]}}]	35	2
512	2025-07-31 08:27:53.001635+00	112	۶.آیا دارای نماینده فروش (انحصاری و غیرانحصاری) در داخل کشور هستید؟ 	2	[{"changed": {"fields": ["QuestionEn", "QuestionFa"]}}]	35	2
513	2025-07-31 08:28:05.664438+00	115	۷. آیا دارای نماینده فروش (انحصاری و غیرانحصاری) در خارج از کشور هستید؟ 	2	[{"changed": {"fields": ["QuestionEn", "QuestionFa"]}}]	35	2
514	2025-07-31 08:28:17.986782+00	117	جمع درآمدی که از طریق نمایندگی های فروشِ خود در خارج کشور در AP روز گذشته بدست آوردید چقدر بوده است؟ 	2	[]	35	2
515	2025-07-31 08:29:43.181154+00	117	۸. آیا دارای فروشگاه مجازی هستید؟ 	2	[{"changed": {"fields": ["QuestionID", "QuestionNumber", "Position", "QuestionEn", "QuestionFa", "QuestionType", "AnswerType", "QuestionInsideFa", "QuestionInsideEn", "Step", "Dependency"]}}]	35	2
516	2025-07-31 08:31:39.484111+00	118	جمع درآمدی که از طریق نمایندگی های فروشِ خود در خارج کشور در AP روز گذشته بدست آوردید چقدر بوده است؟ 	1	[{"added": {}}]	35	2
517	2025-07-31 08:31:47.747382+00	115	۷. آیا دارای نماینده فروش (انحصاری و غیرانحصاری) در خارج از کشور هستید؟ 	2	[]	35	2
518	2025-07-31 08:31:56.021792+00	116	در خارج از کشور، چند نماینده فروش دارید؟ 	2	[]	35	2
519	2025-07-31 08:32:16.601927+00	118	جمع درآمدی که از طریق نمایندگی های فروشِ خود در خارج کشور در AP روز گذشته بدست آوردید چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionID"]}}]	35	2
520	2025-07-31 08:32:25.302909+00	117	۸. آیا دارای فروشگاه مجازی هستید؟ 	2	[]	35	2
521	2025-07-31 08:33:24.854314+00	119	تعداد پرسنلی که بر روی فروشگاه مجازی شما کار می کنند چند نفر است؟ 	1	[{"added": {}}]	35	2
522	2025-07-31 08:34:45.566664+00	120	هزینه منابع انسانیِ فروش، بازاریابی و یا پشتیبانِ فروشِ محصولات / خدمات شما در فروشگاه مجازیتان در AP روز گذشته چقدر بوده است؟ 	1	[{"added": {}}]	35	2
523	2025-07-31 08:35:54.860046+00	121	هزینه منابع انسانی که به صورت برون سپاری و یا پروژه ای در راستای فروش و یا ارائه بهترِ خدماتِ فروشگاه مجازی، در AP روز گذشته داشته اید چقدر بوده است؟ 	1	[{"added": {}}]	35	2
524	2025-07-31 08:37:07.186518+00	122	جمع درآمدی که در AP روز گذشته از طریق فروشگاه مجازیتان بدست آوردید چقدر بوده است؟ 	1	[{"added": {}}]	35	2
525	2025-08-01 05:20:47.847585+00	45	۱. آیا در سازمانِ شما همزمان با هم شمارِ زیادی از مذاکراتِ فروش در جریان است که هنوز به نقطه خرید و یا پایان مذاکره نرسیده است؟ 	2	[{"changed": {"fields": ["AnswerType"]}}]	35	2
526	2025-08-01 05:21:06.367374+00	45	۱. آیا در سازمانِ شما همزمان با هم شمارِ زیادی از مذاکراتِ فروش در جریان است که هنوز به نقطه خرید و یا پایان مذاکره نرسیده است؟ 	2	[{"changed": {"fields": ["AnswerType"]}}]	35	2
527	2025-08-01 05:21:27.97644+00	47	۲. آیا ظرفیتِ تحویلِ کالا/خدماتِ شما، بسیار بیشتر از آنچه هست، که در حالِ حاضر اجرایی می شود؟ 	2	[{"changed": {"fields": ["AnswerType"]}}]	35	2
528	2025-08-01 05:24:16.229295+00	58	۸. از کدام شیوه های زیر، مشتریانتان با شما ارتباط برقرار می کنند؟ 	2	[{"changed": {"fields": ["AnswerType"]}}]	35	2
529	2025-08-01 05:27:45.250414+00	123	مشتریانمان برای ما ایمیل ارسال می کنند 	1	[{"added": {}}]	35	2
602	2025-08-04 12:23:11.565674+00	11	I43	1	[{"added": {}}]	28	2
605	2025-08-04 13:47:13.214398+00	14	I5	1	[{"added": {}}]	28	2
530	2025-08-01 05:29:37.607852+00	124	تعداد افرادی که از این طریق از کلیتِ کسب و کار شما پرسیده اند در  SP روز گذشته چند نفر بوده است؟ 	1	[{"added": {}}]	35	2
531	2025-08-01 05:31:46.250828+00	125	تعداد افرادی که از این طریق دقیقاً در مورد کالا و یا خدماتِ شما پرسیده اند در SP روز گذشته چند نفر بوده است؟ 	1	[{"added": {}}]	35	2
532	2025-08-01 05:33:31.830632+00	126	پس از جلب توجه افرادی که در SP روز گذشته از این طریق در خصوص کالا و یا خدمات شما پرسیده اند، چه تعداد از آنها خواهان کسب اطلاعات بیشتر در خصوص کالا و یا خدماتِ شما بوده اند؟ 	1	[{"added": {}}]	35	2
533	2025-08-01 05:34:38.781507+00	126	پس از جلب توجه افرادی که در SP روز گذشته از این طریق در خصوص کالا و یا خدمات شما پرسیده اند، چه تعداد از آنها خواهان کسب اطلاعات بیشتر در خصوص کالا و یا خدماتِ شما بوده اند؟ 	2	[]	35	2
534	2025-08-01 05:35:26.278593+00	126	از کل افرادی که در SP روز گذشته از طریق این کانالِ ارتباطی با آنها مذاکره داشته اید، چند نفر خرید کرده اند؟ 	2	[{"changed": {"fields": ["QuestionID", "QuestionNumber", "Position", "QuestionEn", "QuestionFa"]}}]	35	2
535	2025-08-01 05:38:35.174789+00	125	تعداد افرادی که از این طریق دقیقاً در مورد کالا و یا خدماتِ شما پرسیده اند در SP روز گذشته چند نفر بوده است؟ 	2	[]	35	2
536	2025-08-01 05:38:51.008025+00	125	تعداد افرادی که از این طریق دقیقاً در مورد کالا و یا خدماتِ شما پرسیده اند در SP روز گذشته چند نفر بوده است؟ 	2	[]	35	2
537	2025-08-01 05:39:55.528088+00	127	از کل افرادی که در SP روز گذشته از طریق این کانالِ ارتباطی با آنها مذاکره داشته اید، چند نفر خرید کرده اند؟ 	1	[{"added": {}}]	35	2
538	2025-08-01 05:47:34.766649+00	6	6: Feedbacks 	1	[{"added": {}}]	34	2
539	2025-08-01 05:48:57.663524+00	128	از میان افرادی که در SP روز گذشته به آنها کالا/ خدمات خود را فروخته اید، چند نفر از خریدِ خود منصرف شده اند و کالا/خدمات معامله شده را به شما برگردانده اند؟ 	1	[{"added": {}}]	35	2
540	2025-08-01 05:49:24.030252+00	129	از میان افرادی که در SP روز گذشته به آنها کالا/ خدمات خود را فروخته اید، چند نفر کالا و خدماتی که خریده اند را پس داده و درخواست کالا و خدماتی دیگر از شما داشته اند؟ 	1	[{"added": {}}]	35	2
541	2025-08-01 05:50:06.451178+00	130	هزینه محصولاتِ مرجوعی و یا قراردادهای ملُغی شده در بازه زمانی SP روز گذشته چقدر بوده است؟ 	1	[{"added": {}}]	35	2
542	2025-08-01 05:54:22.339878+00	131	تعداد مشتریانِ شما در دوره قبلیِ فروش چند نفر بوده است (هر دوره فروشِ شما SP روزه است) 	1	[{"added": {}}]	35	2
543	2025-08-01 05:57:56.229884+00	132	بازه زمانی SP روزِ گذشته را بررسی کنید. در این بازه زمانی چند مشتری داشته اید؟ 	1	[{"added": {}}]	35	2
544	2025-08-01 05:58:55.796745+00	133	چه تعداد از مشتریان و یا افرادی که از شما خرید انجام داده اند، در SP روز گذشته به شما بازخورد منفی داده اند و یا ابراز نارضایتی کرده و شکایت داشته اند؟ 	1	[{"added": {}}]	35	2
545	2025-08-01 05:59:47.209192+00	134	بازه زمانی SP روزِ گذشته را بررسی کنید. در این بازه زمانی چند مشتری داشته اید؟ 	1	[{"added": {}}]	35	2
546	2025-08-01 06:01:12.302646+00	134	بازه زمانی SP روزِ گذشته را بررسی کنید. در این بازه زمانی چند مشتری داشته اید؟ 	2	[{"changed": {"fields": ["Position", "QuestionEn", "QuestionHelpEn", "QuestionHelpFa"]}}]	35	2
547	2025-08-01 06:05:47.59179+00	134	در SP روز گذشته، چند نفر از مشتریانتان به شما بازخوردِ مثبتِ مشخص داده اند؟ 	2	[{"changed": {"fields": ["QuestionID", "QuestionNumber", "Position", "QuestionEn", "QuestionFa", "QuestionHelpEn", "QuestionHelpFa"]}}]	35	2
548	2025-08-01 06:07:08.068729+00	135	در SP روز گذشته، چه تعداد از مشتریانِ سابقِ شما، درخواستِ خریدِ مجددِ همان کالا / خدمتی که سابقاً دریافت کرده بودند، داشته اند 	1	[{"added": {}}]	35	2
549	2025-08-01 06:08:32.111859+00	136	در SP روز گذشته، چه تعداد از مشتریانِ سابقِ شما، درخواست خرید کالایی دیگر (متفاوت از آنچه قبلًا از شما تهیه کرده بودند) را داشته اند؟ 	1	[{"added": {}}]	35	2
550	2025-08-01 06:10:08.780129+00	137	در SP روز گذشته، چه تعداد از مشتریان سابقِ خود را از دست داده اید؟ 	1	[{"added": {}}]	35	2
551	2025-08-01 06:10:16.724854+00	136	در SP روز گذشته، چه تعداد از مشتریانِ سابقِ شما، درخواست خرید کالایی دیگر (متفاوت از آنچه قبلًا از شما تهیه کرده بودند) را داشته اند؟ 	2	[{"changed": {"fields": ["Step"]}}]	35	2
552	2025-08-01 06:11:08.130612+00	137	۱۰. در SP روز گذشته، چه تعداد از مشتریان سابقِ خود را از دست داده اید؟ 	2	[{"changed": {"fields": ["Questionnaire", "QuestionFa"]}}]	35	2
553	2025-08-01 06:11:18.494748+00	136	۹. در SP روز گذشته، چه تعداد از مشتریانِ سابقِ شما، درخواست خرید کالایی دیگر (متفاوت از آنچه قبلًا از شما تهیه کرده بودند) را داشته اند؟ 	2	[{"changed": {"fields": ["QuestionFa"]}}]	35	2
554	2025-08-01 06:11:36.749123+00	135	۸. در SP روز گذشته، چه تعداد از مشتریانِ سابقِ شما، درخواستِ خریدِ مجددِ همان کالا / خدمتی که سابقاً دریافت کرده بودند، داشته اند 	2	[{"changed": {"fields": ["QuestionFa"]}}]	35	2
555	2025-08-01 06:11:46.637646+00	134	۷. در SP روز گذشته، چند نفر از مشتریانتان به شما بازخوردِ مثبتِ مشخص داده اند؟ 	2	[{"changed": {"fields": ["QuestionFa"]}}]	35	2
556	2025-08-01 06:11:54.837092+00	133	۶. چه تعداد از مشتریان و یا افرادی که از شما خرید انجام داده اند، در SP روز گذشته به شما بازخورد منفی داده اند و یا ابراز نارضایتی کرده و شکایت داشته اند؟ 	2	[{"changed": {"fields": ["QuestionFa"]}}]	35	2
557	2025-08-01 06:12:03.995564+00	132	۵. بازه زمانی SP روزِ گذشته را بررسی کنید. در این بازه زمانی چند مشتری داشته اید؟ 	2	[{"changed": {"fields": ["QuestionFa"]}}]	35	2
558	2025-08-01 06:12:12.845451+00	131	۴. تعداد مشتریانِ شما در دوره قبلیِ فروش چند نفر بوده است (هر دوره فروشِ شما SP روزه است) 	2	[{"changed": {"fields": ["QuestionFa"]}}]	35	2
559	2025-08-01 06:12:22.924554+00	130	۳. هزینه محصولاتِ مرجوعی و یا قراردادهای ملُغی شده در بازه زمانی SP روز گذشته چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionFa"]}}]	35	2
560	2025-08-01 06:12:43.294543+00	129	۲. از میان افرادی که در SP روز گذشته به آنها کالا/ خدمات خود را فروخته اید، چند نفر کالا و خدماتی که خریده اند را پس داده و درخواست کالا و خدماتی دیگر از شما داشته اند؟ 	2	[{"changed": {"fields": ["QuestionFa"]}}]	35	2
561	2025-08-01 06:12:55.088579+00	128	۱. از میان افرادی که در SP روز گذشته به آنها کالا/ خدمات خود را فروخته اید، چند نفر از خریدِ خود منصرف شده اند و کالا/خدمات معامله شده را به شما برگردانده اند؟ 	2	[{"changed": {"fields": ["QuestionFa"]}}]	35	2
562	2025-08-01 06:14:24.226096+00	137	۱۱. بازه زمانی فروش محصولات/ خدماتِ شما SP روزه است. در بازه زمانی مشابه قبلی (قبل از بازه زمانی فروش حالِ حاضر) تعداد فروشِ محصولات/ خدمات شما چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionEn", "QuestionFa"]}}]	35	2
563	2025-08-01 06:15:08.186204+00	137	۱۱. بازه زمانی فروش محصولات/ خدماتِ شما SP روزه است. در بازه زمانی مشابه قبلی (قبل از بازه زمانی فروش حالِ حاضر) تعداد فروشِ محصولات/ خدمات شما چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionID", "QuestionNumber", "Position"]}}]	35	2
564	2025-08-01 06:17:12.870596+00	138	۱۰. در SP روز گذشته، چه تعداد از مشتریان سابقِ خود را از دست داده اید؟ 	1	[{"added": {}}]	35	2
565	2025-08-01 06:19:52.224501+00	139	۱۲. در بازه زمانی مشابه قبلی (قبل از بازه زمانی فروش حالِ حاضر) چند ریال از محصولات و خدماتِ خود را فروخته اید؟ 	1	[{"added": {}}]	35	2
566	2025-08-01 06:20:59.372487+00	140	درآمد حاصل از این مشتریان جدید در SP روز گذشته چقدر بوده است؟ 	1	[{"added": {}}]	35	2
567	2025-08-01 06:21:16.847112+00	139	۱۲. در بازه زمانی مشابه قبلی (قبل از بازه زمانی فروش حالِ حاضر) چند ریال از محصولات و خدماتِ خود را فروخته اید؟ 	2	[{"changed": {"fields": ["Step"]}}]	35	2
568	2025-08-01 06:21:44.687046+00	140	۱۳. درآمد حاصل از این مشتریان جدید در SP روز گذشته چقدر بوده است؟ 	2	[{"changed": {"fields": ["QuestionFa"]}}]	35	2
569	2025-08-01 06:24:07.716376+00	138	۱۰. در SP روز گذشته، چه تعداد از مشتریان سابقِ خود را از دست داده اید؟ 	2	[{"changed": {"fields": ["Step"]}}]	35	2
570	2025-08-01 06:24:21.680338+00	139	۱۲. در بازه زمانی مشابه قبلی (قبل از بازه زمانی فروش حالِ حاضر) چند ریال از محصولات و خدماتِ خود را فروخته اید؟ 	2	[{"changed": {"fields": ["Step"]}}]	35	2
571	2025-08-01 06:24:28.190828+00	140	۱۳. درآمد حاصل از این مشتریان جدید در SP روز گذشته چقدر بوده است؟ 	2	[{"changed": {"fields": ["Step"]}}]	35	2
572	2025-08-01 06:26:32.695067+00	141	۱۴. بازه زمانی فروش محصولات/ خدماتِ شما 30 روزه است. در بازه زمانی مشابه قبلی(قبل از بازه زمانی فروش حالِ حاضر) درآمد حاصل از مشتریانِ جدید شما چقدر بوده است؟ 	1	[{"added": {}}]	35	2
573	2025-08-01 06:29:03.627599+00	142	۱۵. جمع مبلغ فاکتورهای فروشِ شما در SP روز گذشته چقدر بوده است؟ 	1	[{"added": {}}]	35	2
574	2025-08-01 06:32:22.468763+00	143	None 	1	[{"added": {}}]	35	2
575	2025-08-01 06:32:31.305125+00	142	۱۵. جمع مبلغ فاکتورهای فروشِ شما در SP روز گذشته چقدر بوده است؟ 	2	[]	35	2
576	2025-08-01 06:33:52.494223+00	143	۱۶. هنگامی که یک مشتری با شما ارتباط برقرار می کند، متوسط زمانِ پاسخگویی نیروهای فروش به تقاضای ایشان چقدر است؟ 	2	[{"changed": {"fields": ["QuestionNumber", "Position", "QuestionEn", "QuestionFa"]}}]	35	2
577	2025-08-01 06:34:54.175367+00	144	۱۷. در SP روز گذشته، بطور متوسط، هر مشتری از شما چند مرتبه خرید کرده است؟ 	1	[{"added": {}}]	35	2
578	2025-08-01 06:36:10.777285+00	145	۱۸. در AP روز گذشته، بطور متوسط، هر مشتری از شما چند مرتبه خرید کرده است؟ 	1	[{"added": {}}]	35	2
579	2025-08-02 08:10:30.297085+00	53	۳. چند نفر از افراد جدیدی که در SP روز گذشته با آنها واردِ مذاکره فروش شده اید (اعم از اینکه از شما خرید کرده باشند یا اینکه از شما خرید نکرده باشند) تا پای خریدِ کالا/ خدماتِ شما پیش رفته اند؟ 	2	[{"changed": {"fields": ["QuestionFa"]}}]	35	2
580	2025-08-02 08:11:46.10285+00	57	۷. احتمال می دهید چند درصد از مشتریانی که در SP روز گذشته با آنها مذاکره کرده اید، اما مذاکراتِ شما به خرید نرسیده است، در آینده از شما خرید کنند؟ 	2	[{"changed": {"fields": ["AnswerType", "QuestionInsideFa", "QuestionInsideEn"]}}]	35	2
581	2025-08-03 14:12:36.7361+00	50	zohreh@gmail.com	3		4	2
582	2025-08-03 14:12:36.74665+00	47	zshangi@gmail.com	3		4	2
583	2025-08-03 14:15:02.740383+00	2	اشتراک شش ماهه/ یک کسب و کار	1	[{"added": {}}]	26	2
584	2025-08-03 14:49:01.154171+00	51	zshangi@gmail.com	3		4	2
585	2025-08-04 07:33:25.161928+00	52	zshangi@gmail.com	3		4	2
586	2025-08-04 07:35:34.943956+00	53	zshangi@gmail.com	3		4	2
587	2025-08-04 07:59:38.750299+00	54	zshangi@gmail.com	3		4	2
588	2025-08-04 08:19:51.955178+00	55	zshangi@gmail.com	3		4	2
589	2025-08-04 08:51:07.755789+00	7	metrixz.site@gmail.com	3		4	2
590	2025-08-04 08:51:07.762891+00	56	zshangi@gmail.com	3		4	2
591	2025-08-04 08:52:24.652267+00	57	metrixz.site@gmail.com	3		4	2
592	2025-08-04 08:53:06.805324+00	58	zshangi@gmail.com	3		4	2
593	2025-08-04 08:57:45.282681+00	59	zshangi@gmail.com	3		4	2
594	2025-08-04 08:58:44.166722+00	60	zshangi@gmail.com	3		4	2
595	2025-08-04 10:41:06.860907+00	8	I12	2	[{"changed": {"fields": ["Name"]}}]	28	2
596	2025-08-04 10:41:42.932107+00	7	I20	2	[{"changed": {"fields": ["Name"]}}]	28	2
597	2025-08-04 10:42:18.73672+00	9	I11	2	[{"changed": {"fields": ["Name", "TitleFa"]}}]	28	2
598	2025-08-04 10:44:33.390413+00	10	I40	2	[{"changed": {"fields": ["Name", "TitleFa"]}}]	28	2
607	2025-08-04 13:49:10.98745+00	16	I7	1	[{"added": {}}]	28	2
\.


--
-- Data for Name: django_content_type; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.django_content_type (id, app_label, model) FROM stdin;
1	admin	logentry
2	auth	permission
3	auth	group
4	auth	user
5	contenttypes	contenttype
6	sessions	session
7	token_blacklist	blacklistedtoken
8	token_blacklist	outstandingtoken
9	authtoken	token
10	authtoken	tokenproxy
11	base	brandprofile
12	base	dataseries
13	base	report
14	base	reportsection
15	base	questionoverview
16	base	questioncommiunications
17	base	initialsettingbrand
18	base	company
19	base	questionsalesprocess
20	base	questionsystemcapacity
21	base	questionfeedback
22	base	userprofile
23	base	inbox
24	base	requestdemo
25	base	order
26	base	plan
27	base	payzarin
28	base	index
29	base	questionaffiliateretails
30	mainwebsite	category
31	mainwebsite	tag
32	mainwebsite	blogpost
33	mainwebsite	alertmodal
34	base	questionnaire
35	base	questionnaireitems
36	base	dataserie_questionnaire
37	dashboardContent	category
38	dashboardContent	mainmenu
39	dashboardContent	submenu
40	dashboardContent	subcategory
41	dashboardContent	content
42	base	questionnaire_answers
43	base	questionnaire_answer
\.


--
-- Data for Name: django_migrations; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.django_migrations (id, app, name, applied) FROM stdin;
1	contenttypes	0001_initial	2025-02-20 09:59:00.07559+00
2	auth	0001_initial	2025-02-20 09:59:00.157349+00
3	admin	0001_initial	2025-02-20 09:59:00.185851+00
4	admin	0002_logentry_remove_auto_add	2025-02-20 09:59:00.197129+00
5	admin	0003_logentry_add_action_flag_choices	2025-02-20 09:59:00.206923+00
6	contenttypes	0002_remove_content_type_name	2025-02-20 09:59:00.223425+00
7	auth	0002_alter_permission_name_max_length	2025-02-20 09:59:00.23258+00
8	auth	0003_alter_user_email_max_length	2025-02-20 09:59:00.242032+00
9	auth	0004_alter_user_username_opts	2025-02-20 09:59:00.250099+00
10	auth	0005_alter_user_last_login_null	2025-02-20 09:59:00.25852+00
11	auth	0006_require_contenttypes_0002	2025-02-20 09:59:00.261226+00
12	auth	0007_alter_validators_add_error_messages	2025-02-20 09:59:00.268752+00
13	auth	0008_alter_user_username_max_length	2025-02-20 09:59:00.282749+00
14	auth	0009_alter_user_last_name_max_length	2025-02-20 09:59:00.298097+00
15	auth	0010_alter_group_name_max_length	2025-02-20 09:59:00.309244+00
16	auth	0011_update_proxy_permissions	2025-02-20 09:59:00.317251+00
17	auth	0012_alter_user_first_name_max_length	2025-02-20 09:59:00.325498+00
18	authtoken	0001_initial	2025-02-20 09:59:00.343572+00
19	authtoken	0002_auto_20160226_1747	2025-02-20 09:59:00.376095+00
20	authtoken	0003_tokenproxy	2025-02-20 09:59:00.379803+00
21	base	0001_initial	2025-02-20 09:59:00.576081+00
22	base	0002_rename_qb_01_advertise_otherwebsite_questioncommiunications_qb_10_advertise_otherwebsite_and_more	2025-02-20 09:59:00.7206+00
23	base	0003_questionsalesprocess	2025-02-20 09:59:00.753594+00
24	base	0004_questionsalesprocess_qc_08_email_and_more	2025-02-20 09:59:00.782+00
25	base	0005_questionsalesprocess_qc_08_inperson_and_more	2025-02-20 09:59:00.881618+00
26	base	0006_rename_qc_01_questionsalesprocess_qc07_and_more	2025-02-20 09:59:01.099073+00
27	base	0007_company_typecompany	2025-02-20 09:59:01.110947+00
28	base	0008_rename_frameanalysis_initialsettingbrand_qa01_and_more	2025-02-20 09:59:01.123448+00
29	base	0009_initialsettingbrand_user	2025-02-20 09:59:01.144719+00
30	base	0010_initialsettingbrand_qa08	2025-02-20 09:59:01.165023+00
31	base	0011_alter_initialsettingbrand_qa08	2025-02-20 09:59:01.188205+00
32	base	0012_rename_antocipate_customer_questionoverview_qa02_and_more	2025-02-20 09:59:01.253204+00
33	base	0013_rename_qc_08_email_questionsalesprocess_qc08_email_and_more	2025-02-20 09:59:01.674212+00
34	base	0014_questionsalesprocess_percentcomplete	2025-02-20 09:59:01.688447+00
35	base	0015_rename_qc_08_inperson_questionsalesprocess_qc08_inperson_and_more	2025-02-20 09:59:01.848065+00
36	base	0016_alter_questionsalesprocess_qc07_and_more	2025-02-20 09:59:01.937961+00
37	base	0017_questionfeedback_qe15_type	2025-02-20 09:59:01.955596+00
38	base	0018_questioncommiunications_percentcomplete	2025-02-20 09:59:01.975723+00
39	base	0019_remove_questioncommiunications_qb_02_advertise_google_and_more	2025-02-20 09:59:03.324237+00
40	base	0020_rename_qb26_questioncommiunications_qb26_1_and_more	2025-02-20 09:59:03.471667+00
41	base	0021_rename_qb40_1_questioncommiunications_qb40_and_more	2025-02-20 09:59:03.495768+00
42	base	0022_brandprofile_resume_and_more	2025-02-20 09:59:03.513649+00
43	base	0023_userprofile	2025-02-20 09:59:03.550129+00
44	base	0024_userprofile_guide_shown	2025-02-20 09:59:03.568637+00
45	base	0025_dataseries_datereportrequest	2025-02-20 09:59:03.584+00
46	base	0026_dataseries_reportrequest	2025-02-20 09:59:03.605455+00
47	base	0027_userprofile_mobile_userprofile_address_and_more	2025-02-20 09:59:03.831723+00
48	base	0028_userprofile_guideanalysis_shown	2025-02-20 09:59:03.85103+00
49	base	0029_alter_questionfeedback_qe03_and_more	2025-02-20 09:59:03.893673+00
50	base	0030_alter_questionfeedback_qe03_and_more	2025-02-20 09:59:03.926855+00
51	base	0031_report_file	2025-02-20 09:59:03.950902+00
52	base	0032_dataseries_reportsubmit	2025-02-20 09:59:03.968763+00
53	base	0033_brandprofile_activebrand	2025-02-20 09:59:03.983401+00
54	base	0034_inbox	2025-02-20 09:59:04.02842+00
55	base	0035_inbox_isarchived_inbox_isdeleted_inbox_isreaded_and_more	2025-02-20 09:59:04.09017+00
56	base	0036_brandprofile_currency	2025-02-20 09:59:04.101747+00
57	base	0037_requestdemo	2025-02-20 09:59:04.113631+00
58	base	0038_initialsettingbrand_typeqa07	2025-02-20 09:59:04.129159+00
59	base	0039_alter_initialsettingbrand_qa08	2025-02-20 09:59:04.167537+00
60	base	0040_order_plan_payzarin_order_plan_order_user	2025-02-20 09:59:04.266489+00
61	base	0041_userprofile_login_method	2025-02-20 09:59:04.287579+00
62	base	0042_index	2025-02-20 09:59:04.298193+00
63	base	0043_remove_questioncommiunications_qb25_and_more	2025-02-20 09:59:04.68079+00
64	base	0044_remove_questionaffiliateretails_qb34_and_more	2025-02-20 09:59:06.668262+00
65	sessions	0001_initial	2025-02-20 09:59:06.700615+00
66	token_blacklist	0001_initial	2025-02-20 09:59:06.779569+00
67	token_blacklist	0002_outstandingtoken_jti_hex	2025-02-20 09:59:06.803838+00
68	token_blacklist	0003_auto_20171017_2007	2025-02-20 09:59:06.832401+00
69	token_blacklist	0004_auto_20171017_2013	2025-02-20 09:59:06.863602+00
70	token_blacklist	0005_remove_outstandingtoken_jti	2025-02-20 09:59:06.890719+00
71	token_blacklist	0006_auto_20171017_2113	2025-02-20 09:59:06.908845+00
72	token_blacklist	0007_auto_20171017_2214	2025-02-20 09:59:06.972401+00
73	token_blacklist	0008_migrate_to_bigautofield	2025-02-20 09:59:07.044227+00
74	token_blacklist	0010_fix_migrate_to_bigautofield	2025-02-20 09:59:07.091377+00
75	token_blacklist	0011_linearizes_history	2025-02-20 09:59:07.094898+00
76	token_blacklist	0012_alter_outstandingtoken_user	2025-02-20 09:59:07.123775+00
77	base	0045_userprofile_examplechart_shown	2025-04-12 11:44:47.901597+00
78	base	0046_userprofile_have_subscription	2025-04-12 11:44:47.932736+00
79	base	0047_userprofile_percentcomplete	2025-04-12 11:44:47.952153+00
80	mainwebsite	0001_initial	2025-04-12 11:44:48.108365+00
81	mainwebsite	0002_remove_blogpost_content_remove_blogpost_title_and_more	2025-04-12 11:44:48.382986+00
82	mainwebsite	0003_blogpost_image_alter_blogpost_content_en_and_more	2025-04-12 11:44:48.418217+00
83	mainwebsite	0004_alter_blogpost_content_en_alter_blogpost_content_fa	2025-04-12 11:44:48.43453+00
84	mainwebsite	0005_alter_blogpost_slug_alter_category_slug_and_more	2025-04-12 11:44:48.461911+00
85	base	0048_alter_questionfeedback_qe03_and_more	2025-04-14 15:35:31.515247+00
86	base	0049_brandprofile_is_submitted	2025-04-21 08:39:45.350378+00
87	base	0050_index_image	2025-04-21 08:39:45.372553+00
88	base	0051_alter_index_image	2025-04-21 09:52:59.022152+00
89	mainwebsite	0006_blogpost_typelang	2025-04-28 15:35:35.601929+00
90	mainwebsite	0007_alertmodal	2025-05-03 15:34:39.79572+00
91	base	0052_remove_questioncommiunications_qb56_and_more	2025-05-10 15:22:38.665297+00
92	base	0053_questionoverview_qa02_1	2025-05-10 15:22:38.692233+00
93	base	0054_questionoverview_qa03_1	2025-05-10 15:22:38.715411+00
94	base	0055_questionfeedback_qe17	2025-05-10 15:22:38.740462+00
95	base	0056_questioncommiunications_qb58	2025-05-13 14:28:51.777164+00
96	base	0057_questionoverview_qa04_1	2025-05-13 14:28:51.814415+00
97	base	0058_questionsystemcapacity_qd06_and_more	2025-05-13 14:28:51.888353+00
98	base	0059_brandprofile_has_dataseries	2025-05-17 15:29:08.026801+00
99	base	0060_questionaffiliateretails_qb251_and_more	2025-05-25 16:46:27.451805+00
100	base	0061_rename_qa02_1_questionoverview_qa010_and_more	2025-05-29 17:50:42.533886+00
101	base	0062_rename_qa010_questionoverview_qa10	2025-05-29 17:50:42.555789+00
102	base	0063_rename_qb57_questioncommiunications_qb56_and_more	2025-05-29 17:50:42.593998+00
103	base	0064_rename_qb26_1_questionaffiliateretails_qb26_and_more	2025-05-29 17:50:42.985772+00
104	base	0065_questionfeedback_qe18	2025-05-29 17:50:43.016339+00
105	base	0066_remove_report_dataseries_report_dataseries	2025-05-31 15:32:44.030087+00
106	base	0067_rename_payment_idref_payzarin_ref_id_and_more	2025-06-01 15:58:46.136677+00
107	base	0068_alter_questionfeedback_qe16	2025-06-11 16:19:00.51967+00
108	base	0069_questioncommiunications_qb57	2025-06-11 16:19:00.564667+00
109	base	0070_userprofile_guidebrands_shown	2025-06-29 09:22:49.660892+00
110	base	0071_alter_questionsystemcapacity_qd06	2025-07-08 15:20:58.195607+00
111	base	0072_questionnaire_questionnaireitems	2025-07-08 15:20:58.273039+00
112	base	0073_alter_questionnaire_nameen_and_more	2025-07-08 15:20:58.290807+00
113	base	0074_questionnaire_descen_questionnaire_descfa	2025-07-08 15:20:58.304425+00
114	base	0075_dataserie_questionnaire	2025-07-14 12:29:15.706071+00
115	base	0076_alter_questionnaireitems_indexen_and_more	2025-07-14 12:29:15.731399+00
116	dashboardContent	0001_initial	2025-07-14 12:29:15.864166+00
117	dashboardContent	0002_remove_content_image_remove_content_title_en_and_more	2025-07-14 12:29:15.885908+00
118	dashboardContent	0003_subcategory_hovericon	2025-07-14 12:29:15.902503+00
119	base	0077_rename_position_questionnaireitems_step_and_more	2025-07-15 10:24:11.12763+00
120	base	0078_questionnaireitems_questionhelp	2025-07-15 10:24:11.141687+00
121	base	0079_remove_questionnaireitems_questionhelp_and_more	2025-07-15 10:24:11.174529+00
122	base	0080_questionnaireitems_hasradio_and_more	2025-07-20 14:25:37.285842+00
123	base	0002_questionnaire_answer	2025-07-21 15:13:01.292683+00
124	base	0003_auto_20250721_1555	2025-07-21 16:03:52.323923+00
125	base	0004_auto_20250721_1606	2025-07-21 16:09:32.901348+00
126	base	0005_auto_20250721_1610	2025-07-21 16:11:32.575576+00
127	base	0006_auto_20250722_0941	2025-07-22 09:43:44.756519+00
128	base	0003_auto_20250722_1129	2025-07-22 11:52:53.59123+00
129	base	0004_remove_hasRadio	2025-07-22 11:52:53.601084+00
130	base	0003_remove_questionnaire_answer_question_id_and_more	2025-07-29 06:26:45.841501+00
131	base	0004_auto_20250729_0640	2025-07-29 06:46:31.994948+00
\.


--
-- Data for Name: django_session; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.django_session (session_key, session_data, expire_date) FROM stdin;
lisd00ehnab7e67e5x5fh3mj9655odzo	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1tl3S8:JOe4Ofh69ETcQ4ZPqargOTDuQQ9v6F3yfAaW1t3BqRs	2025-03-06 10:06:44.662856+00
2z3017c6fkgasg3i2koarq6fnwrei5h3	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1tl3kV:HXu4HdLdkq1BTzaBo6l6wD1jAwfHt3zfKUtY4IrZohQ	2025-03-06 10:25:43.619033+00
bzfhyg5cr0mp78k7o7k1spb34wytizqk	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1tl3yF:tOx_2V2-afhLItmwlW9LZnbpDnf4bAS6R_ATLPPiiQU	2025-03-06 10:39:55.859756+00
1ciuuxk0ud3rixrbweue79fyf9h9q7zm	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1tmrTO:KitWnhFPvZxx7HQ42Y3fjRXvDV7NNm4pafo2GXAXicw	2025-03-11 09:43:30.685628+00
rr0du2a6kait97ni45g02k7vd5msy7jk	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1tp4AK:u5qtNuYo5u5YSx0KUfLmtGmXOIicNZGA8kqAozW_3KM	2025-03-17 11:40:56.136862+00
wpludccv7xtc250xx632xh8l63ai9r3j	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1tp4x6:I5lrKRxms2dmB3HR9BEkh7zmxp8miArabRF3pn3i004	2025-03-17 12:31:20.665225+00
pvagfeijrh4h7bd5o0l6527gj625mmj9	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1tp7f7:-1-dw1CWrCkP6doCG2rOG80w-anj6NERNwKG_YS7W8s	2025-03-17 15:24:57.872076+00
8pro2ofge9vbah6bq80saqxr78tnh9lg	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1tpN3q:CptNRE1jODI_KDtCOPKE4vVVKR0C-mXHi9s_GIe8J1g	2025-03-18 07:51:30.417821+00
hoh6bgsmxe6t0sbdp3v3sx1jvsyc9leq	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1tpNsY:5KxADrLUEEqgJCjU0yTKghCbVDewK9VaSp1f4MaZdcU	2025-03-18 08:43:54.955675+00
7y74nrex84grr236skimxkd64dkn11aj	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1tpOGC:6lOlel3GSFqCf4PdSyzno1RdPm2ShA1-gvAn7rdu6E8	2025-03-18 09:08:20.289452+00
w24s7jqlnjx0y4nwqxozi6vyyycnlx3l	eyJhbW91bnQiOjc3MDAwMDAwfQ:1tpPJ6:KjVEkWtHm0G0GaDR23elrduLTiK7gAX15ALZ09brF2c	2025-03-18 10:15:24.015883+00
sgeukvk6sgp9ekd1852iwod8lak9wyyf	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1tpQkE:pwbGu9czyj9QgrZbv1g8OVaeaCyLKHmEfMAglpjdcyc	2025-03-18 11:47:30.735531+00
csvpykrdn0nivfoh6aa58u4ezlc8icg3	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1tpQlz:bwUvTmd1xm9-p6AG41SNSD1F7ZbB9goqZgTosfvNW94	2025-03-18 11:49:19.315483+00
bfxwzmbmzoi7i9sb3101i63gy2gky628	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1tpQn2:ysHcjtyrq2XPiZ-swO-4poqoiXnfa-8uC1qFDJOp8vo	2025-03-18 11:50:24.64812+00
jdqv80tq1ad18tgaq7kw8bys95j39xmi	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1u3uG3:YYwsp0BhWsX-zlQLkAO-E257xigNG0O7D8jsnHPPZ5c	2025-04-27 10:08:11.116528+00
i74g9lbz4z105exhrjyd9ye84tqxqugy	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1u5LD3:vP4FnBhfVAh0v7uhNfkSmwashSKP2nw2iwdEjg_lDVM	2025-05-01 09:07:01.077712+00
k6366dc7q705kdgdjvlaky7domh51chx	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1u5iM9:I8hDoQeHgYEkpqR_reM2Yq08HYXP2F99-_72FYljDIo	2025-05-02 09:49:57.649803+00
z2s0vxhxthgd3mebnz03te4bz04cm3se	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1u62Ka:2cZU6txFF2RxkEzVzxq-Vou_KRWy-BhGXIIcD8FenJ4	2025-05-03 07:09:40.10913+00
jer8rouiv6ncxg6sriqrf6qah776gqnc	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1u6mhB:SYFjkmZTQQT41tvYG7E93fOaKpbVmIggHoLyGsQ2D-o	2025-05-05 08:40:05.230012+00
gjyr7xrtvszh5apg12lw19g112xpehtg	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1u6mmf:F_FFDRTMv1O8xjZC7Y3CvCkNIocySN9-uw_jlebLvM0	2025-05-05 08:45:45.441334+00
yvweantrywf129tgxxjim2es79blzviy	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1u6n6f:ut3gEi6LO_zoqscHdwdyKIVX1O6eZuvuREMvRtQIfsw	2025-05-05 09:06:25.932963+00
8qv39wd1td5yb4c0e51p45wta50eh4lq	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1u6nq6:HiNzrsM7IMei6EIqbMX-Il1gflgdwkEQNNDDMPlTx4I	2025-05-05 09:53:22.75639+00
pe5t9heyqmnjv6keuhrfob1l4825yvo6	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1u6nxD:Ca6D9M4SU99aXmHH3xy3ZR8Nl_AO-D0ZCU6HOVoiUFU	2025-05-05 10:00:43.910383+00
1w8upxbcfflsauuo6y1p5tn8o5ff83tq	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1u6o8U:wZ3uDRfl2BCrYuHhY6f7tKtkzjVHeN_jVBLwG_wtmsc	2025-05-05 10:12:22.331231+00
6zv8pelwr863oyflrzt5u34bhzf0ttim	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1u6oCW:brpMkUvJJaGxJ0UOIP9J3Gd44-nur8356mo5pfgiVWk	2025-05-05 10:16:32.01143+00
ahf2ytqdc51xaua96v1syen8cbzfivu6	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1u6qCC:CqL89q3isUjMcbNXnNufd6A8dJjbyLPQFKLreOcMYpc	2025-05-05 12:24:20.551726+00
7m7fjletubvetjw6unwif3vx1vgcywg1	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1u6r07:t1ABCtNKFk4PNmvT2Sm9SQ1YxJjLEMba_jrPX9JN-ns	2025-05-05 13:15:55.283304+00
167f3vuu0xox7dr3m6761h3g65wezzvw	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1u7C6o:2nbeiPDcGAHx9hlrufK8-9u9q-UoLm8Xp7aX4rAtzds	2025-05-06 11:48:14.291439+00
q7cxigxgih9kvvhbqurh2t1ddy2v4goi	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1u7DHF:09vURxJCIaf_KzclwTpXdf7yellXpdG21T47m6wKe7I	2025-05-06 13:03:05.576423+00
qzuzamxlu8i50ft76hal6yc4u7pzup6w	eyJhbW91bnQiOjQ5MDAwMDAwfQ:1u8w6P:e7H_DyyMkqCv3gUVfHsH55Lht89yhV9wQ3iVRfhISlw	2025-05-11 07:07:01.766323+00
rlv4pvlp1wyqw6twq0gc2yqumda1wxcs	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1u9JED:NIv6TPcobOGVt3kSrTRZA8QOFVFXVo44iXyAZwnn-oE	2025-05-12 07:48:37.005297+00
u4bfnj1001vphhdrki5ntobqhwcifxfr	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1u9Qkt:aY_LkRWC62q-gW2XvHuon7kNc3nOkWCzY1UJG7o6Qdg	2025-05-12 15:50:51.086962+00
u4il0ezq7j3ckqfdbcntp1tl4svemvmb	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1u9iLx:E9LE6pQdnOp19EXA60y95RLdxp9C5ywAZr94pjbSe1I	2025-05-13 10:38:17.608768+00
1mi0vb5vzkqqmoz7ze0dh1qabh2yya24	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1uBEO8:Ms8kdWhCcKdQSD2Py2Yt1sDRh8H5__LPkDuRrxcamhQ	2025-05-17 15:02:48.978634+00
ip94hny6ocpbaew8i3u14qockshpmeop	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1uBEuh:O1bMqr1naYK_FGr0EQcBfAGC2DPUJvuADr3_fJgtbVQ	2025-05-17 15:36:27.420835+00
245wa3crcoq19fio26i8z6f9xprzqj3l	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1uBFWR:8RiIz7JVyeksia2Kbrd8DIfFUCN5Ja7wKvv2EWzR6-U	2025-05-17 16:15:27.400514+00
8u5rt1jkzukfoiaz0ad3nre0zrby0r68	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1uESLA:R33R_ypGxb40EyOVU9J4JfzOmbN3H9RXHbzp99kFrbQ	2025-05-26 12:33:04.697237+00
v336fahv1qtv1jzi1gjeo8indoajktmk	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1uEqjz:tGuGgENbi9mg7ZC0LCuu-3o-JSzFJv4z_jXyMIp-weU	2025-05-27 14:36:19.035698+00
s4tx4dyycqg800vzc90qhdcgzmsgizm4	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1uGYbR:nFRNk4FhVTxQpM1h6XfDhNb2ux_esw-j8ONCnUS_WCg	2025-06-01 07:38:33.940097+00
3bfqrinv8koou1tflc35zqlolc49cqb8	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1uJWIn:lBxqvEAOfEOpYL37QKoLFMrls39FFVxeHWE4MWU_cv0	2025-06-09 11:47:33.915763+00
5km9a1zdn2wt8i7w2iyywrzrnr95ge4x	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1uJYSx:Q0j3lf6SxLIeyb6F8gapV3iFmCtBP8wN92rO4aUOlTs	2025-06-09 14:06:11.806973+00
4513ragm4sdh7adtubmbvyhjvovh8ucu	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1uM32J:uuL2JO3UknIoKWcwuRttNFnq5A3jMwbAK_n_MGVYT1Q	2025-06-16 11:08:59.351093+00
ug711p4igp83fjuaf9khv6nskb9m5rlr	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1uM7z5:Z540iE_uOSIqd52hOAEJsTUaO3dt9LjKAfay4ig2xPA	2025-06-16 16:25:59.761013+00
m40tgrlq1intxsuhn5tzbubic8b4fgd6	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1uODxQ:LVmxTYRXUXQVmVN2gJQdi2G_yvEAxwPsvJqrk3dycrA	2025-06-22 11:12:56.562058+00
tn09z1fc42h50hud3m43izjmwrp9eifp	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1uOXas:Li5dBXqEEOcRbPeEgNxt0L-KgAtDJMOKvYY7_bm_8XM	2025-06-23 08:10:58.565303+00
7ukxcla027qsw9wj8acf52lyxoean8dg	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1uOXas:Li5dBXqEEOcRbPeEgNxt0L-KgAtDJMOKvYY7_bm_8XM	2025-06-23 08:10:58.916963+00
4qz33rssn4ulc6slveu8235wys4vn9ua	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1uOY16:Oc84Yt1iNOu2KN7wseOmXiDoEiFihkwyF5j1Co6LmHw	2025-06-23 08:38:04.762588+00
a6ipjyybyjmmpo04b7iqq54arcrr5urn	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1uOyey:5Boz0eD4PbFTZEVJ0QQXR150syVTNYoG4Xf2dPc_OGo	2025-06-24 13:05:00.859477+00
bld8g44fur7a0uzsi1k7p60gwiuv17tu	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1uP0Gn:VuYVyHUZn8MzrZw7mjPszHlHFNyFvwdpwQQDEJoMUKA	2025-06-24 14:48:09.152748+00
vgmywk2cn8dq32dcetpk1xgpeqsrvfdm	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1uPNKP:m6s9JEmlBPTU20WDHcRZIcTAfe8fVSSHNnkUub6P8PM	2025-06-25 15:25:25.39449+00
kdzp3kk763cosur3dnv4hfepmxp9q2gr	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1uPOBK:_LxPYojP0amDgY22KhBJypbYi4WFz3vb-ADM6UjjIAU	2025-06-25 16:20:06.989153+00
6hhp3vuyzgibzqb568oc7erzivn5arr3	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1uVrD0:yKIBfbnyBFItvUN33gLHXpXCd8pCQft45cto6dqGTEI	2025-07-13 12:32:34.264582+00
shnmlzc08nbxlaqurdqottiyfilf92pa	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1ubILQ:buSCO77TIIuQIL_s8BEQskbNzAFINaUyxe_elMfLpS8	2025-07-28 12:31:44.635287+00
t003mpdxis5codhfyaogx069cptxeouc	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1ubJl4:romPAtUKrPuibydkYA4iez_e_v0VnK2L1ssGxCFLsII	2025-07-28 14:02:18.591256+00
605duxsbpcafcyopih2qm5ypu9p4054w	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1ubcrl:ccNy2hiOiI9PlKU76arMljXS-oha1pHVnWrSLdIzTZ4	2025-07-29 10:26:29.410993+00
5vajpmk9f2nkpc0g8f7i5rnved058eiv	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1ubeD2:6MT3YWxx4jjOsRBXH4s9q5DBZLKw6ZcfZ6tqcFl8ZG8	2025-07-29 11:52:32.983641+00
vf8ay3vhpwzaz94w3v4w5n22z8gp5daq	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1ud4aF:IXizom9xvyxIRkFfKUsFSB9lUBTWa4qFwbFkBSsabmI	2025-08-02 10:14:23.532985+00
6mgkpmssg870hyt4llqtnmxy6rr5jaq7	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1udUiV:n4hnDB7BlPGZozwMMxjL1JkbCNutEKEyMuu6cILFuBg	2025-08-03 14:08:39.306567+00
1jtxobzpv3zh1irgfzw6lt4ixds95tqv	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1udrdA:qp7gKIHjIRD5kmPb_kwYe65VEE3i9EU6KOeyPG5D0GI	2025-08-04 14:36:40.976374+00
ygqbajgpwrwe7d7h5jbj739l273lb8i1	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1udsHN:eFla8-cgSIKaJLuIVxE6d_zoJH5ajQSZhM-1HJON6wM	2025-08-04 15:18:13.526681+00
cz586pwdl1q71hxzj54jf0nmoiyonook	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1ue9YB:Uld7Ei4ml-r8TIMo8sxV0d-j3eRtboG-1jW-6ssegUg	2025-08-05 09:44:43.478831+00
wf8bvzkt8q3nbyxhtdtwodbc46i6grkp	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1ueB2k:0cVTpvsWTdMLZCohL1sEAhRUj4ydFx0nRCec3pzug9A	2025-08-05 11:20:22.313596+00
pbi6kl8wst3qchjvt2884j2uh6pzicxb	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1ueBk2:AOii26vCwk-P-LMUxvN51ZQZ-2btS83VVAoyMBtrtj4	2025-08-05 12:05:06.58824+00
jtnwi4q0c241m641h48npn3kgsp09nrf	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1ueC5G:Oh9voaVY09E1eDowJ2oB4BN6PdlXfyx8PjtGF5Tv6c8	2025-08-05 12:27:02.894073+00
gq0sp61hjbldu1p4x9mhn1p46q0x88ko	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1ueDQ3:snHE0KhgnWMI7bQjOcW6qR8vLZtEE6SByuCNwC61IXs	2025-08-05 13:52:35.43682+00
ek95z5ognmx7lwywjrdawmww35xylnmr	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1ueEDp:wi0dnCB1hh8lU10oIQrA1556QDq2tOZASlxSQ0IndG0	2025-08-05 14:44:01.213916+00
c0uvknsu64k9bk6rgrah4e5vaix02q7s	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1ugdEX:Rh3KLMtpSBdnH0M2y5kAIWRUENL3VjCwXJVkWhCnWuw	2025-08-12 05:50:41.230102+00
hh7nhtw3j0c6w05kfyjvq07oa1o283y4	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1uh5hD:FTgaCTGG9KO6dPcaADkPxTP2Q2yrXkrFWl9OD-NPuCc	2025-08-13 12:14:11.748362+00
3bigunma1wcx3yo80msly6ihstcpwxa8	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1uhMtC:q4QDrvFngycJ1RD6NB7YnOAIWM_cJ-8iVfboLWMdqOY	2025-08-14 06:35:42.929024+00
pbs7ldpb24y9tuuve156mjyfaeapbdka	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1uhO1I:x3Rgi4rsb8gzYDI-ervJOHApB_AgwCA91k8il5KB-gY	2025-08-14 07:48:08.080931+00
tmnrvg8a5nknlpkn4mqr9jdn362c04tk	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1ui7Jb:mKR1x_iEm1bX6a4Hf-zu34allu1FUCypG2bURd1UUGg	2025-08-16 08:10:03.650572+00
mk36f9hoez5dpxnr4edww6yxf2xvy3sy	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1ui9Ad:fLFPka-nKqIf52YiEFv1EQDfaQh1kMMY4uB6dXWD598	2025-08-16 10:08:55.167946+00
ialsb2lox5gr9uaki64ysd8dvxf885ju	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1uiZRi:oL1oxR4elsepPuznzrXZu5AFmgcPZ-v-ttPbvuwEPZg	2025-08-17 14:12:18.671852+00
2xbfeaab5iy0k42bbl5q73b0q6lcqpmz	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1uia15:36X9XUVdXojkC8WK_UccYS_z9DQuUHOLTEV_HLKcPGM	2025-08-17 14:48:51.08461+00
2dn11j2kpcrhx8hgiago6gkj244kaxdm	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1uiq6V:ii1a0VmR5P4wbRA6fQhOAJOW3jRfBF2wBMAW6o5noQY	2025-08-18 07:59:31.457398+00
1858ptylltt44l5m3nnqem7g98zdr6zo	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1uiqQ6:5-hxeCREQGuQJagGAeYitD0BGePsswdX_tUH-LiyTHQ	2025-08-18 08:19:46.997019+00
au2uqr7ljz5wkvk5xprtjkiyio81ybu3	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1uiquF:ZQ2eUk8EWl--COLO0Og49Z6GnjHGsT9MoJpG84134bQ	2025-08-18 08:50:55.341841+00
h0vmjbhz7g3xi3vd0fom6r9s5gxpsbd6	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1uirbK:e7WtdFilS3e4rAcqQkhSkIr0ZdI3MdYJqbXzmE1mX_o	2025-08-18 09:35:26.3068+00
4r0ub9zs43gi8wnnefl5fc85780no4an	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1uiscW:Xf4rgOizdaTexqtDp4ezSZm9_YYrm5UCIqtT6OLIHQc	2025-08-18 10:40:44.289851+00
sq3pqw9q0qqu73aggu2vui6aaswqlbgz	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1uiyE1:JGM5UGRM6XQ5pL7EwJrVXfIAEU5prYUbT9Hcazt_Q_4	2025-08-18 16:39:49.728106+00
sxm0dr7d9t0rcppkfutu2cl9l83lf3bb	.eJxVjDsOwjAQBe_iGlmO4y8lPWewdr1rHECOFCcV4u4QKQW0b2beSyTY1pq2zkuaSJyFFqffDSE_uO2A7tBus8xzW5cJ5a7Ig3Z5nYmfl8P9O6jQ67dGr3IoEJXR0Q5sM_ngsYyDCcEVCjoYbZXKgI5Gp4FVZuJYInpXvFXi_QHcPTfm:1ujFrt:S_ND3L_Gpg--s3lzbtKn8lum7m9P1IppmBTT6jDGWLo	2025-08-19 11:30:09.14314+00
\.


--
-- Data for Name: mainwebsite_alertmodal; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.mainwebsite_alertmodal (id, title_en, title_fa, content_en, content_fa, image, created_at) FROM stdin;
\.


--
-- Data for Name: mainwebsite_blogpost; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.mainwebsite_blogpost (id, slug, created_at, category_id, content_en, content_fa, title_en, title_fa, image, "typeLang") FROM stdin;
1	the-importance-of-accurate-data-in-business-intelligence-building-a-solid-foundation	2025-04-28 07:52:09.782468+00	1	<p>The Importance of Accurate Data in Business Intelligence: Building a Solid Foundation</p>	<p>اهمیت داده&zwnj;های دقیق در هوش تجاری: ایجاد یک پایه محکم</p>	The Importance of Accurate Data in Business Intelligence: Building a Solid Foundation	اهمیت داده‌های دقیق در هوش تجاری: ایجاد یک پایه محکم	blog_images/blog-04.jpg.png	2
2	how-do-dashboards-transform-your-decision-making	2025-05-26 11:57:59.863629+00	1	<p>In today&rsquo;s world, data is the most important asset of any business &mdash; but only when it&rsquo;s analyzed properly. Business dashboards help you make decisions in the moment, not later, by providing a clear picture of performance, trends, and weaknesses.</p>\r\n\r\n<p>Key benefits of professional dashboards:</p>\r\n\r\n<p>📊 Instant visibility into the state of your business<br />\r\nNo need to collect scattered reports, everything at a glance.</p>\r\n\r\n<p>⚙️ Increase team productivity<br />\r\nWith clear goals and metrics, teams work more accurately.</p>\r\n\r\n<p>🚨 Identify problems quickly<br />\r\nMake decisions with data instead of guesswork.</p>\r\n\r\n<p>📈 Predict trends<br />\r\nIntelligent dashboards illuminate the path to the future by displaying past trends.</p>	<p>در دنیای امروز، داده&zwnj;ها مهم&zwnj;ترین دارایی هر کسب&zwnj;وکار هستند &mdash; اما فقط زمانی که به درستی تحلیل شوند. داشبوردهای کسب&zwnj;وکار با فراهم کردن تصویری واضح از عملکرد، روندها و نقاط ضعف، به شما کمک می&zwnj;کنند در لحظه تصمیم بگیرید، نه بعد از آن.</p>\r\n\r\n<p><strong>مزایای کلیدی داشبوردهای حرفه&zwnj;ای:</strong></p>\r\n\r\n<p>📊 <strong>دید لحظه&zwnj;ای از وضعیت کسب&zwnj;وکار</strong><br />\r\nبدون نیاز به جمع&zwnj;آوری گزارش&zwnj;های پراکنده، همه چیز در یک نگاه.</p>\r\n\r\n<p>⚙️ <strong>افزایش بهره&zwnj;وری تیم&zwnj;ها</strong><br />\r\nبا شفاف&zwnj;سازی اهداف و شاخص&zwnj;ها، تیم&zwnj;ها دقیق&zwnj;تر کار می&zwnj;کنند.</p>\r\n\r\n<p>🚨 <strong>شناسایی سریع مشکلات</strong><br />\r\nبه&zwnj;جای حدس و گمان، با داده تصمیم بگیرید.</p>\r\n\r\n<p>📈 <strong>پیش&zwnj;بینی روندها</strong><br />\r\nداشبوردهای هوشمند با نمایش روندهای گذشته، مسیر آینده را روشن می&zwnj;کنند.</p>	How do dashboards transform your decision-making?	چطور داشبوردها تصمیم‌گیری شما را متحول می‌کنند؟	blog_images/11.png	2
3	business-dashboards-the-digital-compass-of-smart-managers	2025-05-26 12:02:19.968163+00	1	<p>In today&rsquo;s competitive world, speed and accuracy in decision-making are the difference between success and failure. That&rsquo;s where business dashboards come in &mdash; tools that transform raw data into powerful insights.</p>\r\n\r\n<p>📌 What is a dashboard?</p>\r\n\r\n<p>A dashboard is a visual interface that displays key performance indicators (KPIs) and important business information in a concise and understandable way. Much like a car dashboard, it shows you where you are, how fast you&rsquo;re going, and whether anything needs immediate attention.</p>\r\n\r\n<p>Why are dashboards important?</p>\r\n\r\n<p>1. Make faster, better decisions<br />\r\nInstead of relying on gut feelings or guesswork, managers can make decisions based on real data.</p>\r\n\r\n<p>2. Gain transparency into team performance<br />\r\nBy seeing live results, teams can better understand their performance and achieve goals faster.</p>\r\n\r\n<p>3. Save time<br />\r\nInstead of going through long Excel sheets, you can see everything at a glance.</p>\r\n\r\n<p>4. Highly adaptable<br />\r\nDashboards can be customized for any part of your business &mdash; from sales and marketing to HR and customer service.</p>\r\n\r\n<p>📊 What makes a good dashboard?<br />\r\nSimple and understandable design<br />\r\nUp-to-date and reliable information<br />\r\nAbility to filter and personalize<br />\r\nFocus on key KPIs, not extraneous information</p>\r\n\r\n<p>Summary: A dashboard is not just a tool &mdash; it&rsquo;s a competitive advantage<br />\r\nIn an era where data is king, using smart dashboards can put your business several steps ahead of the competition. If you&rsquo;re still using old Excel or manual reports, it&rsquo;s time to start your digital transformation.</p>	<p>در دنیای رقابتی امروز، سرعت و دقت در تصمیم&zwnj;گیری، مرز بین موفقیت و شکست است. اینجاست که داشبوردهای کسب&zwnj;وکار وارد میدان می&zwnj;شوند &mdash; ابزارهایی که داده&zwnj;های خام را به بینش&zwnj;های قدرتمند تبدیل می&zwnj;کنند.</p>\r\n\r\n<h3>📌 داشبورد چیست؟</h3>\r\n\r\n<p>داشبورد یک رابط تصویری است که شاخص&zwnj;های کلیدی عملکرد (KPI) و اطلاعات مهم کسب&zwnj;وکار را به شکلی خلاصه و قابل فهم نمایش می&zwnj;دهد. دقیقاً مثل داشبورد ماشین، به شما نشان می&zwnj;دهد کجا هستید، با چه سرعتی حرکت می&zwnj;کنید، و آیا چیزی نیاز به توجه فوری دارد یا نه.</p>\r\n\r\n<hr />\r\n<h3>چرا داشبورد مهم است؟</h3>\r\n\r\n<p><strong>1. تصمیم&zwnj;گیری سریع&zwnj;تر و بهتر</strong><br />\r\nمدیران به&zwnj;جای اتکا به احساس یا حدس، می&zwnj;توانند بر پایه داده&zwnj;های واقعی تصمیم بگیرند.</p>\r\n\r\n<p><strong>2. شفافیت در عملکرد تیم&zwnj;ها</strong><br />\r\nبا مشاهده زنده نتایج، تیم&zwnj;ها عملکرد خود را بهتر درک می&zwnj;کنند و سریع&zwnj;تر به هدف می&zwnj;رسند.</p>\r\n\r\n<p><strong>3. صرفه&zwnj;جویی در زمان</strong><br />\r\nبه&zwnj;جای بررسی صفحات طولانی اکسل، با یک نگاه همه&zwnj;چیز قابل بررسی است.</p>\r\n\r\n<p><strong>4. تطبیق&zwnj;پذیری بالا</strong><br />\r\nداشبوردها برای هر بخش از کسب&zwnj;وکار &mdash; از فروش و بازاریابی تا منابع انسانی و خدمات مشتری &mdash; قابل تنظیم هستند.</p>\r\n\r\n<hr />\r\n<h3>📊 یک داشبورد خوب چه ویژگی&zwnj;هایی دارد؟</h3>\r\n\r\n<ul>\r\n\t<li>\r\n\t<p>طراحی ساده و قابل درک</p>\r\n\t</li>\r\n\t<li>\r\n\t<p>اطلاعات به&zwnj;روز و قابل اطمینان</p>\r\n\t</li>\r\n\t<li>\r\n\t<p>امکان فیلتر و شخصی&zwnj;سازی</p>\r\n\t</li>\r\n\t<li>\r\n\t<p>تمرکز بر KPIهای کلیدی، نه اطلاعات اضافی</p>\r\n\t</li>\r\n</ul>\r\n\r\n<hr />\r\n<h3>جمع&zwnj;بندی: داشبورد، فقط یک ابزار نیست &mdash; یک مزیت رقابتی است</h3>\r\n\r\n<p>در عصری که داده&zwnj;ها پادشاه هستند، استفاده از داشبوردهای هوشمندانه می&zwnj;تواند کسب&zwnj;وکار شما را چندین گام جلوتر از رقبا قرار دهد. اگر هنوز از اکسل&zwnj;های قدیمی یا گزارش&zwnj;های دستی استفاده می&zwnj;کنید، وقت آن رسیده که تحول دیجیتال را شروع کنید.</p>\r\n\r\n<hr />\r\n<p>&nbsp;</p>	Business Dashboards: The Digital Compass of Smart Managers	داشبوردهای کسب‌وکار: قطب‌نمای دیجیتال مدیران هوشمند	blog_images/blog-02_gadz064.jpg	2
4	why-does-every-business-need-a-dashboard	2025-05-26 12:04:14.965126+00	1	<p>A simple tool for smarter growth</p>\r\n\r\n<p>Today, having enough data is no longer an advantage &mdash; having the right understanding of the data is.</p>\r\n\r\n<p>That&rsquo;s why business dashboards have become one of the most important modern management tools.</p>\r\n\r\n<p>🧩 How do dashboards help us?<br />\r\n✅ Control center for everything<br />\r\nYou no longer need to get reports from several different software. Everything &mdash; from sales and finance to marketing and support &mdash; is on one page.</p>\r\n\r\n<p>✅ Make decisions with confidence<br />\r\nWith live, analyzable data, decision-making becomes a precise and scientific process, not a feeling or guess.</p>\r\n\r\n<p>✅ Continuous performance improvement<br />\r\nDashboards show you where you&rsquo;ve improved, where you&rsquo;ve fallen behind, and where you need to react faster.</p>\r\n\r\n<p>👀 Who is a dashboard critical for?<br />\r\nCEOs to monitor the performance of the entire company</p>\r\n\r\n<p>Sales managers to track customer acquisition trends</p>\r\n\r\n<p>Marketing teams to analyze campaigns</p>\r\n\r\n<p>HR managers to track team productivity</p>\r\n\r\n<p>And even small store owners to control revenue and expenses</p>\r\n\r\n<p>🛠 Real-world example:<br />\r\nSuppose you have an online store. Your dashboard can show:</p>\r\n\r\n<p>Which product sells the most</p>\r\n\r\n<p>Where your website traffic comes from</p>\r\n\r\n<p>What is your customer return rate</p>\r\n\r\n<p>What are your monthly profits and current expenses exactly</p>\r\n\r\n<p>With just a few clicks, all this information is in front of you in a color-coded, graphical format.</p>\r\n\r\n<p>🧠 Conclusion<br />\r\nA dashboard is not just a &ldquo;display&rdquo; &mdash; it&rsquo;s your second mind in managing your business.<br />\r\nIf you don&rsquo;t have a dashboard system yet, now is the best time to set one up.</p>\r\n\r\n<p>The right data, the right tools, and accurate decision-making = a faster path to growth.</p>	<p><strong>یک ابزار ساده برای رشد هوشمندانه&zwnj;تر</strong></p>\r\n\r\n<p>امروز داشتن داده کافی دیگر مزیت نیست &mdash; <strong>داشتن درک درست از داده&zwnj;ها مزیت است.</strong><br />\r\nبرای همین است که داشبوردهای کسب&zwnj;وکار تبدیل به یکی از مهم&zwnj;ترین ابزارهای مدیریت مدرن شده&zwnj;اند.</p>\r\n\r\n<hr />\r\n<h3>🧩 داشبورد چطور به ما کمک می&zwnj;کند؟</h3>\r\n\r\n<p>✅ <strong>مرکز کنترل همه&zwnj;چیز</strong><br />\r\nدیگر لازم نیست از چند نرم&zwnj;افزار مختلف گزارش بگیرید. همه&zwnj;چیز &mdash; از فروش و مالی گرفته تا بازاریابی و پشتیبانی &mdash; در یک صفحه جمع است.</p>\r\n\r\n<p>✅ <strong>تصمیم&zwnj;گیری با اطمینان</strong><br />\r\nبا داده&zwnj;های زنده و قابل تحلیل، تصمیم&zwnj;گیری تبدیل به یک فرآیند دقیق و علمی می&zwnj;شود، نه احساس یا گمان.</p>\r\n\r\n<p>✅ <strong>بهبود مستمر عملکرد</strong><br />\r\nداشبورد به شما نشان می&zwnj;دهد کجا بهتر شده&zwnj;اید، کجا افت کرده&zwnj;اید، و کجا باید سریع&zwnj;تر واکنش نشان دهید.</p>\r\n\r\n<hr />\r\n<h3>👀 برای چه کسانی داشبورد حیاتی است؟</h3>\r\n\r\n<ul>\r\n\t<li>\r\n\t<p>مدیران عامل (CEO) برای رصد عملکرد کل شرکت</p>\r\n\t</li>\r\n\t<li>\r\n\t<p>مدیران فروش برای پیگیری روند جذب مشتری</p>\r\n\t</li>\r\n\t<li>\r\n\t<p>تیم&zwnj;های بازاریابی برای تحلیل کمپین&zwnj;ها</p>\r\n\t</li>\r\n\t<li>\r\n\t<p>مدیران منابع انسانی برای پیگیری بهره&zwnj;وری تیم</p>\r\n\t</li>\r\n\t<li>\r\n\t<p>و حتی صاحبان فروشگاه&zwnj;های کوچک برای کنترل درآمد و هزینه</p>\r\n\t</li>\r\n</ul>\r\n\r\n<hr />\r\n<h3>🛠 مثال واقعی:</h3>\r\n\r\n<p>فرض کنید فروشگاه آنلاین دارید. داشبورد شما می&zwnj;تواند نشان دهد:</p>\r\n\r\n<ul>\r\n\t<li>\r\n\t<p>کدام محصول بیشترین فروش را دارد</p>\r\n\t</li>\r\n\t<li>\r\n\t<p>ترافیک وبسایت از کجا می&zwnj;آید</p>\r\n\t</li>\r\n\t<li>\r\n\t<p>نرخ بازگشت مشتریان چقدر است</p>\r\n\t</li>\r\n\t<li>\r\n\t<p>سود ماهانه و هزینه&zwnj;های جاری دقیقاً چقدر است</p>\r\n\t</li>\r\n</ul>\r\n\r\n<p>تنها با چند کلیک، تمام این اطلاعات به شکل نمودار و رنگ&zwnj;بندی&zwnj;شده، جلوی چشم شماست.</p>\r\n\r\n<hr />\r\n<h3>🧠 نتیجه&zwnj;گیری</h3>\r\n\r\n<p>داشبورد فقط یک &laquo;نمایشگر&raquo; نیست &mdash; <strong>ذهن دوم شما در مدیریت کسب&zwnj;وکار است.</strong><br />\r\nاگر هنوز سیستم داشبورد ندارید، الان بهترین زمان برای راه&zwnj;اندازی آن است.<br />\r\nداده&zwnj;های درست، ابزار مناسب، و تصمیم&zwnj;گیری دقیق = مسیر رشد سریع&zwnj;تر.</p>	Why does every business need a dashboard?	چرا هر کسب‌وکاری به داشبورد نیاز دارد؟	blog_images/blog-01_jLDssLG.jpg	2
\.


--
-- Data for Name: mainwebsite_blogpost_tags; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.mainwebsite_blogpost_tags (id, blogpost_id, tag_id) FROM stdin;
1	1	1
2	2	1
3	3	1
4	4	1
\.


--
-- Data for Name: mainwebsite_category; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.mainwebsite_category (id, slug, name_en, name_fa) FROM stdin;
1	business-analysis	business analysis	تحلیل کسب و کار
\.


--
-- Data for Name: mainwebsite_tag; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.mainwebsite_tag (id, slug, name_en, name_fa) FROM stdin;
1	business	business	کسب و کار
\.


--
-- Data for Name: token_blacklist_blacklistedtoken; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.token_blacklist_blacklistedtoken (id, blacklisted_at, token_id) FROM stdin;
\.


--
-- Data for Name: token_blacklist_outstandingtoken; Type: TABLE DATA; Schema: public; Owner: django
--

COPY public.token_blacklist_outstandingtoken (id, token, created_at, expires_at, user_id, jti) FROM stdin;
2	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoicmVmcmVzaCIsImV4cCI6MTc1NjYzODg0NSwiaWF0IjoxNzQ4ODYyODQ1LCJqdGkiOiIyZDIxZDFhMWM4ZjU0ZDBkOWM3MGRhZGVkNjJhNDRkMiIsInVzZXJfaWQiOjZ9.dvcZ2nl-n5KzyxVFmHByMbCiB33PHaBip2k5J3f6m6Y	2025-06-02 11:14:05.430808+00	2025-08-31 11:14:05+00	6	2d21d1a1c8f54d0d9c70daded62a44d2
3	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoicmVmcmVzaCIsImV4cCI6MTc1NjYzODk3MCwiaWF0IjoxNzQ4ODYyOTcwLCJqdGkiOiI2YjlkMzNlZWVhNzI0MjYyYmNhMTg1OTNkNWYwZTFjMyIsInVzZXJfaWQiOjZ9.iK5DlvYJbxXFQXCNsc_2vuFVRedQ16vFTT9ETHU7RtY	2025-06-02 11:16:10.498821+00	2025-08-31 11:16:10+00	6	6b9d33eeea724262bca18593d5f0e1c3
1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoicmVmcmVzaCIsImV4cCI6MTc1NjYzODYwNCwiaWF0IjoxNzQ4ODYyNjA0LCJqdGkiOiJmYmEzMDg4ZTJjODU0MmYwOTk4MzE0NDg1ZTQzMjMyZCIsInVzZXJfaWQiOjM1fQ.AlEqqL3GMk2laN37jcsg0l0TPhj-pcolg3MzHYP04AU	2025-06-02 11:10:04.710148+00	2025-08-31 11:10:04+00	\N	fba3088e2c8542f0998314485e43232d
4	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoicmVmcmVzaCIsImV4cCI6MTc1NzE1NjM1MywiaWF0IjoxNzQ5MzgwMzUzLCJqdGkiOiJmODcwN2Q2NWJmNWM0MzQ3OTZkOGQ4OTNmMmYxMzQ5ZiIsInVzZXJfaWQiOjM1fQ.GGRKZyNHuQBuLxIa1_ijBrIDk2DdEtSMk8uR7TzAcx0	2025-06-08 10:59:13.628634+00	2025-09-06 10:59:13+00	\N	f8707d65bf5c434796d8d893f2f1349f
5	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoicmVmcmVzaCIsImV4cCI6MTc1NzE1Njg3NCwiaWF0IjoxNzQ5MzgwODc0LCJqdGkiOiIyODYzOTJiYTMzNjU0OTljYmQ0MzQ4NThiOTBiZTgzMCIsInVzZXJfaWQiOjM1fQ.NvUHRcIsNk8UWTUH4H_Woj2H8Q7jBVV_cJybKPP2tuM	2025-06-08 11:07:54.494329+00	2025-09-06 11:07:54+00	\N	286392ba3365499cbd434858b90be830
6	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoicmVmcmVzaCIsImV4cCI6MTc1NzE1NzI3NSwiaWF0IjoxNzQ5MzgxMjc1LCJqdGkiOiIzN2FhNzVhNmM0MWM0YjRiYjFjNzE1MWZlOGI5NWE3MCIsInVzZXJfaWQiOjM1fQ.I4LIdlL5U06N7BO_00_CTKTrG02IjY0vwYFnJ-w0lFE	2025-06-08 11:14:35.813491+00	2025-09-06 11:14:35+00	\N	37aa75a6c41c4b4bb1c7151fe8b95a70
7	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoicmVmcmVzaCIsImV4cCI6MTc1NzE2NDEwNCwiaWF0IjoxNzQ5Mzg4MTA0LCJqdGkiOiI3YjNlNGRkMTJiZmE0YjFjYjQ0NWY1MDA0MTAxYWM1ZCIsInVzZXJfaWQiOjM1fQ.lhiJPVXsM1pxuI9ezyK-OKovMo7Yw_yWIPjgu4Ka6UE	2025-06-08 13:08:24.385324+00	2025-09-06 13:08:24+00	\N	7b3e4dd12bfa4b1cb445f5004101ac5d
8	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoicmVmcmVzaCIsImV4cCI6MTc1NzE2NDI1MCwiaWF0IjoxNzQ5Mzg4MjUwLCJqdGkiOiJiY2JmNDFmZmNkYWE0MWNjOWI5MjkzZmFjNzE1N2NlNiIsInVzZXJfaWQiOjM1fQ._SjMBLePewDV9bx_1ezS3sbpGnbRAZY0jfZiH-_ZqGg	2025-06-08 13:10:50.329963+00	2025-09-06 13:10:50+00	\N	bcbf41ffcdaa41cc9b9293fac7157ce6
\.


--
-- Name: auth_group_id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.auth_group_id_seq', 1, false);


--
-- Name: auth_group_permissions_id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.auth_group_permissions_id_seq', 1, false);


--
-- Name: auth_permission_id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.auth_permission_id_seq', 172, true);


--
-- Name: auth_user_groups_id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.auth_user_groups_id_seq', 1, false);


--
-- Name: auth_user_id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.auth_user_id_seq', 60, true);


--
-- Name: auth_user_user_permissions_id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.auth_user_user_permissions_id_seq', 1, false);


--
-- Name: base_brandprofile__id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.base_brandprofile__id_seq', 21, true);


--
-- Name: base_company__id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.base_company__id_seq', 15, true);


--
-- Name: base_dataserie_questionnaire__id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.base_dataserie_questionnaire__id_seq', 14, true);


--
-- Name: base_dataseries__id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.base_dataseries__id_seq', 33, true);


--
-- Name: base_inbox_id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.base_inbox_id_seq', 6, true);


--
-- Name: base_index__id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.base_index__id_seq', 16, true);


--
-- Name: base_initialsettingbrand__id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.base_initialsettingbrand__id_seq', 9, true);


--
-- Name: base_payzarin__id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.base_payzarin__id_seq', 13, true);


--
-- Name: base_plan__id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.base_plan__id_seq', 2, true);


--
-- Name: base_questionaffiliateretails__id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.base_questionaffiliateretails__id_seq', 10, true);


--
-- Name: base_questioncommiunications__id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.base_questioncommiunications__id_seq', 12, true);


--
-- Name: base_questionfeedback__id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.base_questionfeedback__id_seq', 8, true);


--
-- Name: base_questionnaire__id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.base_questionnaire__id_seq', 6, true);


--
-- Name: base_questionnaire_answer__id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.base_questionnaire_answer__id_seq', 151, true);


--
-- Name: base_questionnaire_answers__id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.base_questionnaire_answers__id_seq', 25, true);


--
-- Name: base_questionnaireitems__id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.base_questionnaireitems__id_seq', 145, true);


--
-- Name: base_questionoverview__id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.base_questionoverview__id_seq', 12, true);


--
-- Name: base_questionsalesprocess__id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.base_questionsalesprocess__id_seq', 9, true);


--
-- Name: base_questionsystemcapacity__id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.base_questionsystemcapacity__id_seq', 11, true);


--
-- Name: base_report__id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.base_report__id_seq', 7, true);


--
-- Name: base_report_dataseries_id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.base_report_dataseries_id_seq', 5, true);


--
-- Name: base_reportsection__id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.base_reportsection__id_seq', 1, false);


--
-- Name: base_requestdemo__id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.base_requestdemo__id_seq', 3, true);


--
-- Name: base_userprofile_id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.base_userprofile_id_seq', 55, true);


--
-- Name: dashboardContent_category__id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public."dashboardContent_category__id_seq"', 1, true);


--
-- Name: dashboardContent_content__id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public."dashboardContent_content__id_seq"', 9, true);


--
-- Name: dashboardContent_mainmenu__id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public."dashboardContent_mainmenu__id_seq"', 3, true);


--
-- Name: dashboardContent_subcategory__id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public."dashboardContent_subcategory__id_seq"', 6, true);


--
-- Name: dashboardContent_submenu__id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public."dashboardContent_submenu__id_seq"', 9, true);


--
-- Name: django_admin_log_id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.django_admin_log_id_seq', 607, true);


--
-- Name: django_content_type_id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.django_content_type_id_seq', 43, true);


--
-- Name: django_migrations_id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.django_migrations_id_seq', 131, true);


--
-- Name: mainwebsite_alertmodal_id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.mainwebsite_alertmodal_id_seq', 1, false);


--
-- Name: mainwebsite_blogpost_id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.mainwebsite_blogpost_id_seq', 4, true);


--
-- Name: mainwebsite_blogpost_tags_id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.mainwebsite_blogpost_tags_id_seq', 4, true);


--
-- Name: mainwebsite_category_id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.mainwebsite_category_id_seq', 1, true);


--
-- Name: mainwebsite_tag_id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.mainwebsite_tag_id_seq', 1, true);


--
-- Name: token_blacklist_blacklistedtoken_id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.token_blacklist_blacklistedtoken_id_seq', 1, false);


--
-- Name: token_blacklist_outstandingtoken_id_seq; Type: SEQUENCE SET; Schema: public; Owner: django
--

SELECT pg_catalog.setval('public.token_blacklist_outstandingtoken_id_seq', 8, true);


--
-- Name: auth_group auth_group_name_key; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.auth_group
    ADD CONSTRAINT auth_group_name_key UNIQUE (name);


--
-- Name: auth_group_permissions auth_group_permissions_group_id_permission_id_0cd325b0_uniq; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.auth_group_permissions
    ADD CONSTRAINT auth_group_permissions_group_id_permission_id_0cd325b0_uniq UNIQUE (group_id, permission_id);


--
-- Name: auth_group_permissions auth_group_permissions_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.auth_group_permissions
    ADD CONSTRAINT auth_group_permissions_pkey PRIMARY KEY (id);


--
-- Name: auth_group auth_group_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.auth_group
    ADD CONSTRAINT auth_group_pkey PRIMARY KEY (id);


--
-- Name: auth_permission auth_permission_content_type_id_codename_01ab375a_uniq; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.auth_permission
    ADD CONSTRAINT auth_permission_content_type_id_codename_01ab375a_uniq UNIQUE (content_type_id, codename);


--
-- Name: auth_permission auth_permission_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.auth_permission
    ADD CONSTRAINT auth_permission_pkey PRIMARY KEY (id);


--
-- Name: auth_user_groups auth_user_groups_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.auth_user_groups
    ADD CONSTRAINT auth_user_groups_pkey PRIMARY KEY (id);


--
-- Name: auth_user_groups auth_user_groups_user_id_group_id_94350c0c_uniq; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.auth_user_groups
    ADD CONSTRAINT auth_user_groups_user_id_group_id_94350c0c_uniq UNIQUE (user_id, group_id);


--
-- Name: auth_user auth_user_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.auth_user
    ADD CONSTRAINT auth_user_pkey PRIMARY KEY (id);


--
-- Name: auth_user_user_permissions auth_user_user_permissions_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.auth_user_user_permissions
    ADD CONSTRAINT auth_user_user_permissions_pkey PRIMARY KEY (id);


--
-- Name: auth_user_user_permissions auth_user_user_permissions_user_id_permission_id_14a6b632_uniq; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.auth_user_user_permissions
    ADD CONSTRAINT auth_user_user_permissions_user_id_permission_id_14a6b632_uniq UNIQUE (user_id, permission_id);


--
-- Name: auth_user auth_user_username_key; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.auth_user
    ADD CONSTRAINT auth_user_username_key UNIQUE (username);


--
-- Name: authtoken_token authtoken_token_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.authtoken_token
    ADD CONSTRAINT authtoken_token_pkey PRIMARY KEY (key);


--
-- Name: authtoken_token authtoken_token_user_id_key; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.authtoken_token
    ADD CONSTRAINT authtoken_token_user_id_key UNIQUE (user_id);


--
-- Name: base_brandprofile base_brandprofile_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_brandprofile
    ADD CONSTRAINT base_brandprofile_pkey PRIMARY KEY (_id);


--
-- Name: base_company base_company_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_company
    ADD CONSTRAINT base_company_pkey PRIMARY KEY (_id);


--
-- Name: base_dataserie_questionnaire base_dataserie_questionnaire_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_dataserie_questionnaire
    ADD CONSTRAINT base_dataserie_questionnaire_pkey PRIMARY KEY (_id);


--
-- Name: base_dataseries base_dataseries_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_dataseries
    ADD CONSTRAINT base_dataseries_pkey PRIMARY KEY (_id);


--
-- Name: base_inbox base_inbox_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_inbox
    ADD CONSTRAINT base_inbox_pkey PRIMARY KEY (id);


--
-- Name: base_index base_index_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_index
    ADD CONSTRAINT base_index_pkey PRIMARY KEY (_id);


--
-- Name: base_initialsettingbrand base_initialsettingbrand_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_initialsettingbrand
    ADD CONSTRAINT base_initialsettingbrand_pkey PRIMARY KEY (_id);


--
-- Name: base_payzarin base_payzarin_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_payzarin
    ADD CONSTRAINT base_payzarin_pkey PRIMARY KEY (_id);


--
-- Name: base_plan base_plan_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_plan
    ADD CONSTRAINT base_plan_pkey PRIMARY KEY (_id);


--
-- Name: base_questionaffiliateretails base_questionaffiliateretails_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_questionaffiliateretails
    ADD CONSTRAINT base_questionaffiliateretails_pkey PRIMARY KEY (_id);


--
-- Name: base_questioncommiunications base_questioncommiunications_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_questioncommiunications
    ADD CONSTRAINT base_questioncommiunications_pkey PRIMARY KEY (_id);


--
-- Name: base_questionfeedback base_questionfeedback_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_questionfeedback
    ADD CONSTRAINT base_questionfeedback_pkey PRIMARY KEY (_id);


--
-- Name: base_questionnaire_answer base_questionnaire_answer_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_questionnaire_answer
    ADD CONSTRAINT base_questionnaire_answer_pkey PRIMARY KEY (_id);


--
-- Name: base_questionnaire_answers base_questionnaire_answers_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_questionnaire_answers
    ADD CONSTRAINT base_questionnaire_answers_pkey PRIMARY KEY (_id);


--
-- Name: base_questionnaire base_questionnaire_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_questionnaire
    ADD CONSTRAINT base_questionnaire_pkey PRIMARY KEY (_id);


--
-- Name: base_questionnaireitems base_questionnaireitems_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_questionnaireitems
    ADD CONSTRAINT base_questionnaireitems_pkey PRIMARY KEY (_id);


--
-- Name: base_questionoverview base_questionoverview_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_questionoverview
    ADD CONSTRAINT base_questionoverview_pkey PRIMARY KEY (_id);


--
-- Name: base_questionsalesprocess base_questionsalesprocess_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_questionsalesprocess
    ADD CONSTRAINT base_questionsalesprocess_pkey PRIMARY KEY (_id);


--
-- Name: base_questionsystemcapacity base_questionsystemcapacity_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_questionsystemcapacity
    ADD CONSTRAINT base_questionsystemcapacity_pkey PRIMARY KEY (_id);


--
-- Name: base_report_dataseries base_report_dataseries_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_report_dataseries
    ADD CONSTRAINT base_report_dataseries_pkey PRIMARY KEY (id);


--
-- Name: base_report_dataseries base_report_dataseries_report_id_dataseries_id_bc0c996b_uniq; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_report_dataseries
    ADD CONSTRAINT base_report_dataseries_report_id_dataseries_id_bc0c996b_uniq UNIQUE (report_id, dataseries_id);


--
-- Name: base_report base_report_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_report
    ADD CONSTRAINT base_report_pkey PRIMARY KEY (_id);


--
-- Name: base_reportsection base_reportsection_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_reportsection
    ADD CONSTRAINT base_reportsection_pkey PRIMARY KEY (_id);


--
-- Name: base_requestdemo base_requestdemo_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_requestdemo
    ADD CONSTRAINT base_requestdemo_pkey PRIMARY KEY (_id);


--
-- Name: base_userprofile base_userprofile_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_userprofile
    ADD CONSTRAINT base_userprofile_pkey PRIMARY KEY (id);


--
-- Name: base_userprofile base_userprofile_user_id_key; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_userprofile
    ADD CONSTRAINT base_userprofile_user_id_key UNIQUE (user_id);


--
-- Name: dashboardContent_category dashboardContent_category_name_en_key; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public."dashboardContent_category"
    ADD CONSTRAINT "dashboardContent_category_name_en_key" UNIQUE (name_en);


--
-- Name: dashboardContent_category dashboardContent_category_name_fa_key; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public."dashboardContent_category"
    ADD CONSTRAINT "dashboardContent_category_name_fa_key" UNIQUE (name_fa);


--
-- Name: dashboardContent_category dashboardContent_category_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public."dashboardContent_category"
    ADD CONSTRAINT "dashboardContent_category_pkey" PRIMARY KEY (_id);


--
-- Name: dashboardContent_content dashboardContent_content_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public."dashboardContent_content"
    ADD CONSTRAINT "dashboardContent_content_pkey" PRIMARY KEY (_id);


--
-- Name: dashboardContent_mainmenu dashboardContent_mainmenu_name_en_key; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public."dashboardContent_mainmenu"
    ADD CONSTRAINT "dashboardContent_mainmenu_name_en_key" UNIQUE (name_en);


--
-- Name: dashboardContent_mainmenu dashboardContent_mainmenu_name_fa_key; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public."dashboardContent_mainmenu"
    ADD CONSTRAINT "dashboardContent_mainmenu_name_fa_key" UNIQUE (name_fa);


--
-- Name: dashboardContent_mainmenu dashboardContent_mainmenu_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public."dashboardContent_mainmenu"
    ADD CONSTRAINT "dashboardContent_mainmenu_pkey" PRIMARY KEY (_id);


--
-- Name: dashboardContent_subcategory dashboardContent_subcategory_color_key; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public."dashboardContent_subcategory"
    ADD CONSTRAINT "dashboardContent_subcategory_color_key" UNIQUE (color);


--
-- Name: dashboardContent_subcategory dashboardContent_subcategory_hoverIcon_key; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public."dashboardContent_subcategory"
    ADD CONSTRAINT "dashboardContent_subcategory_hoverIcon_key" UNIQUE ("hoverIcon");


--
-- Name: dashboardContent_subcategory dashboardContent_subcategory_icon_key; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public."dashboardContent_subcategory"
    ADD CONSTRAINT "dashboardContent_subcategory_icon_key" UNIQUE (icon);


--
-- Name: dashboardContent_subcategory dashboardContent_subcategory_name_en_key; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public."dashboardContent_subcategory"
    ADD CONSTRAINT "dashboardContent_subcategory_name_en_key" UNIQUE (name_en);


--
-- Name: dashboardContent_subcategory dashboardContent_subcategory_name_fa_key; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public."dashboardContent_subcategory"
    ADD CONSTRAINT "dashboardContent_subcategory_name_fa_key" UNIQUE (name_fa);


--
-- Name: dashboardContent_subcategory dashboardContent_subcategory_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public."dashboardContent_subcategory"
    ADD CONSTRAINT "dashboardContent_subcategory_pkey" PRIMARY KEY (_id);


--
-- Name: dashboardContent_submenu dashboardContent_submenu_name_en_key; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public."dashboardContent_submenu"
    ADD CONSTRAINT "dashboardContent_submenu_name_en_key" UNIQUE (name_en);


--
-- Name: dashboardContent_submenu dashboardContent_submenu_name_fa_key; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public."dashboardContent_submenu"
    ADD CONSTRAINT "dashboardContent_submenu_name_fa_key" UNIQUE (name_fa);


--
-- Name: dashboardContent_submenu dashboardContent_submenu_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public."dashboardContent_submenu"
    ADD CONSTRAINT "dashboardContent_submenu_pkey" PRIMARY KEY (_id);


--
-- Name: django_admin_log django_admin_log_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.django_admin_log
    ADD CONSTRAINT django_admin_log_pkey PRIMARY KEY (id);


--
-- Name: django_content_type django_content_type_app_label_model_76bd3d3b_uniq; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.django_content_type
    ADD CONSTRAINT django_content_type_app_label_model_76bd3d3b_uniq UNIQUE (app_label, model);


--
-- Name: django_content_type django_content_type_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.django_content_type
    ADD CONSTRAINT django_content_type_pkey PRIMARY KEY (id);


--
-- Name: django_migrations django_migrations_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.django_migrations
    ADD CONSTRAINT django_migrations_pkey PRIMARY KEY (id);


--
-- Name: django_session django_session_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.django_session
    ADD CONSTRAINT django_session_pkey PRIMARY KEY (session_key);


--
-- Name: mainwebsite_alertmodal mainwebsite_alertmodal_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.mainwebsite_alertmodal
    ADD CONSTRAINT mainwebsite_alertmodal_pkey PRIMARY KEY (id);


--
-- Name: mainwebsite_blogpost mainwebsite_blogpost_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.mainwebsite_blogpost
    ADD CONSTRAINT mainwebsite_blogpost_pkey PRIMARY KEY (id);


--
-- Name: mainwebsite_blogpost mainwebsite_blogpost_slug_key; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.mainwebsite_blogpost
    ADD CONSTRAINT mainwebsite_blogpost_slug_key UNIQUE (slug);


--
-- Name: mainwebsite_blogpost_tags mainwebsite_blogpost_tags_blogpost_id_tag_id_4710a9a6_uniq; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.mainwebsite_blogpost_tags
    ADD CONSTRAINT mainwebsite_blogpost_tags_blogpost_id_tag_id_4710a9a6_uniq UNIQUE (blogpost_id, tag_id);


--
-- Name: mainwebsite_blogpost_tags mainwebsite_blogpost_tags_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.mainwebsite_blogpost_tags
    ADD CONSTRAINT mainwebsite_blogpost_tags_pkey PRIMARY KEY (id);


--
-- Name: mainwebsite_category mainwebsite_category_name_en_key; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.mainwebsite_category
    ADD CONSTRAINT mainwebsite_category_name_en_key UNIQUE (name_en);


--
-- Name: mainwebsite_category mainwebsite_category_name_fa_key; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.mainwebsite_category
    ADD CONSTRAINT mainwebsite_category_name_fa_key UNIQUE (name_fa);


--
-- Name: mainwebsite_category mainwebsite_category_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.mainwebsite_category
    ADD CONSTRAINT mainwebsite_category_pkey PRIMARY KEY (id);


--
-- Name: mainwebsite_category mainwebsite_category_slug_key; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.mainwebsite_category
    ADD CONSTRAINT mainwebsite_category_slug_key UNIQUE (slug);


--
-- Name: mainwebsite_tag mainwebsite_tag_name_en_key; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.mainwebsite_tag
    ADD CONSTRAINT mainwebsite_tag_name_en_key UNIQUE (name_en);


--
-- Name: mainwebsite_tag mainwebsite_tag_name_fa_key; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.mainwebsite_tag
    ADD CONSTRAINT mainwebsite_tag_name_fa_key UNIQUE (name_fa);


--
-- Name: mainwebsite_tag mainwebsite_tag_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.mainwebsite_tag
    ADD CONSTRAINT mainwebsite_tag_pkey PRIMARY KEY (id);


--
-- Name: mainwebsite_tag mainwebsite_tag_slug_key; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.mainwebsite_tag
    ADD CONSTRAINT mainwebsite_tag_slug_key UNIQUE (slug);


--
-- Name: token_blacklist_blacklistedtoken token_blacklist_blacklistedtoken_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.token_blacklist_blacklistedtoken
    ADD CONSTRAINT token_blacklist_blacklistedtoken_pkey PRIMARY KEY (id);


--
-- Name: token_blacklist_blacklistedtoken token_blacklist_blacklistedtoken_token_id_key; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.token_blacklist_blacklistedtoken
    ADD CONSTRAINT token_blacklist_blacklistedtoken_token_id_key UNIQUE (token_id);


--
-- Name: token_blacklist_outstandingtoken token_blacklist_outstandingtoken_jti_hex_d9bdf6f7_uniq; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.token_blacklist_outstandingtoken
    ADD CONSTRAINT token_blacklist_outstandingtoken_jti_hex_d9bdf6f7_uniq UNIQUE (jti);


--
-- Name: token_blacklist_outstandingtoken token_blacklist_outstandingtoken_pkey; Type: CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.token_blacklist_outstandingtoken
    ADD CONSTRAINT token_blacklist_outstandingtoken_pkey PRIMARY KEY (id);


--
-- Name: auth_group_name_a6ea08ec_like; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX auth_group_name_a6ea08ec_like ON public.auth_group USING btree (name varchar_pattern_ops);


--
-- Name: auth_group_permissions_group_id_b120cbf9; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX auth_group_permissions_group_id_b120cbf9 ON public.auth_group_permissions USING btree (group_id);


--
-- Name: auth_group_permissions_permission_id_84c5c92e; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX auth_group_permissions_permission_id_84c5c92e ON public.auth_group_permissions USING btree (permission_id);


--
-- Name: auth_permission_content_type_id_2f476e4b; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX auth_permission_content_type_id_2f476e4b ON public.auth_permission USING btree (content_type_id);


--
-- Name: auth_user_groups_group_id_97559544; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX auth_user_groups_group_id_97559544 ON public.auth_user_groups USING btree (group_id);


--
-- Name: auth_user_groups_user_id_6a12ed8b; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX auth_user_groups_user_id_6a12ed8b ON public.auth_user_groups USING btree (user_id);


--
-- Name: auth_user_user_permissions_permission_id_1fbb5f2c; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX auth_user_user_permissions_permission_id_1fbb5f2c ON public.auth_user_user_permissions USING btree (permission_id);


--
-- Name: auth_user_user_permissions_user_id_a95ead1b; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX auth_user_user_permissions_user_id_a95ead1b ON public.auth_user_user_permissions USING btree (user_id);


--
-- Name: auth_user_username_6821ab7c_like; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX auth_user_username_6821ab7c_like ON public.auth_user USING btree (username varchar_pattern_ops);


--
-- Name: authtoken_token_key_10f0b77e_like; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX authtoken_token_key_10f0b77e_like ON public.authtoken_token USING btree (key varchar_pattern_ops);


--
-- Name: base_brandprofile_company_id_dfb45fe3; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX base_brandprofile_company_id_dfb45fe3 ON public.base_brandprofile USING btree (company_id);


--
-- Name: base_company_user_id_0146f508; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX base_company_user_id_0146f508 ON public.base_company USING btree (user_id);


--
-- Name: base_dataserie_questionnaire_dataseries_id_b6c5cb97; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX base_dataserie_questionnaire_dataseries_id_b6c5cb97 ON public.base_dataserie_questionnaire USING btree (dataseries_id);


--
-- Name: base_dataserie_questionnaire_questionnaire_id_067c5957; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX base_dataserie_questionnaire_questionnaire_id_067c5957 ON public.base_dataserie_questionnaire USING btree (questionnaire_id);


--
-- Name: base_dataseries_brandprofile_id_0c4c871b; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX base_dataseries_brandprofile_id_0c4c871b ON public.base_dataseries USING btree (brandprofile_id);


--
-- Name: base_inbox_receiver_id_8ea2822e; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX base_inbox_receiver_id_8ea2822e ON public.base_inbox USING btree (receiver_id);


--
-- Name: base_inbox_sender_id_36f05c99; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX base_inbox_sender_id_36f05c99 ON public.base_inbox USING btree (sender_id);


--
-- Name: base_initialsettingbrand_brandprofile_id_1d18f0eb; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX base_initialsettingbrand_brandprofile_id_1d18f0eb ON public.base_initialsettingbrand USING btree (brandprofile_id);


--
-- Name: base_initialsettingbrand_user_id_f1d3b383; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX base_initialsettingbrand_user_id_f1d3b383 ON public.base_initialsettingbrand USING btree (user_id);


--
-- Name: base_payzarin_plan_id_4107d235; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX base_payzarin_plan_id_4107d235 ON public.base_payzarin USING btree (plan_id);


--
-- Name: base_payzarin_user_id_59e5a905; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX base_payzarin_user_id_59e5a905 ON public.base_payzarin USING btree (user_id);


--
-- Name: base_questionaffiliateretails_dataseries_id_b2c7c65e; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX base_questionaffiliateretails_dataseries_id_b2c7c65e ON public.base_questionaffiliateretails USING btree (dataseries_id);


--
-- Name: base_questioncommiunications_dataseries_id_4d417297; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX base_questioncommiunications_dataseries_id_4d417297 ON public.base_questioncommiunications USING btree (dataseries_id);


--
-- Name: base_questionfeedback_dataseries_id_29664b53; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX base_questionfeedback_dataseries_id_29664b53 ON public.base_questionfeedback USING btree (dataseries_id);


--
-- Name: base_questionnaire_answer_dataseries_id_18b64759; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX base_questionnaire_answer_dataseries_id_18b64759 ON public.base_questionnaire_answer USING btree (dataseries_id);


--
-- Name: base_questionnaire_answer_questionnaireItems_id_2521cdd5; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX "base_questionnaire_answer_questionnaireItems_id_2521cdd5" ON public.base_questionnaire_answer USING btree ("questionnaireItems_id");


--
-- Name: base_questionnaire_answers_dataseries_id_65b9019a; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX base_questionnaire_answers_dataseries_id_65b9019a ON public.base_questionnaire_answers USING btree (dataseries_id);


--
-- Name: base_questionnaire_answers_questionnaireItems_id_fabf2970; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX "base_questionnaire_answers_questionnaireItems_id_fabf2970" ON public.base_questionnaire_answers USING btree ("questionnaireItems_id");


--
-- Name: base_questionnaireitems_questionnaire_id_77e22d8d; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX base_questionnaireitems_questionnaire_id_77e22d8d ON public.base_questionnaireitems USING btree (questionnaire_id);


--
-- Name: base_questionoverview_dataseries_id_f6aaac18; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX base_questionoverview_dataseries_id_f6aaac18 ON public.base_questionoverview USING btree (dataseries_id);


--
-- Name: base_questionsalesprocess_dataseries_id_7323a30a; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX base_questionsalesprocess_dataseries_id_7323a30a ON public.base_questionsalesprocess USING btree (dataseries_id);


--
-- Name: base_questionsystemcapacity_dataseries_id_1180da08; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX base_questionsystemcapacity_dataseries_id_1180da08 ON public.base_questionsystemcapacity USING btree (dataseries_id);


--
-- Name: base_report_creator_id_5a37c182; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX base_report_creator_id_5a37c182 ON public.base_report USING btree (creator_id);


--
-- Name: base_report_dataseries_dataseries_id_4e2931aa; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX base_report_dataseries_dataseries_id_4e2931aa ON public.base_report_dataseries USING btree (dataseries_id);


--
-- Name: base_report_dataseries_report_id_f7799f89; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX base_report_dataseries_report_id_f7799f89 ON public.base_report_dataseries USING btree (report_id);


--
-- Name: base_reportsection_report_id_662a2887; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX base_reportsection_report_id_662a2887 ON public.base_reportsection USING btree (report_id);


--
-- Name: dashboardContent_category_name_en_d718bd4f_like; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX "dashboardContent_category_name_en_d718bd4f_like" ON public."dashboardContent_category" USING btree (name_en varchar_pattern_ops);


--
-- Name: dashboardContent_category_name_fa_0488ab5f_like; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX "dashboardContent_category_name_fa_0488ab5f_like" ON public."dashboardContent_category" USING btree (name_fa varchar_pattern_ops);


--
-- Name: dashboardContent_content_subMenu_id_07002309; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX "dashboardContent_content_subMenu_id_07002309" ON public."dashboardContent_content" USING btree ("subMenu_id");


--
-- Name: dashboardContent_mainmenu_name_en_a7f12c07_like; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX "dashboardContent_mainmenu_name_en_a7f12c07_like" ON public."dashboardContent_mainmenu" USING btree (name_en varchar_pattern_ops);


--
-- Name: dashboardContent_mainmenu_name_fa_e7009e43_like; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX "dashboardContent_mainmenu_name_fa_e7009e43_like" ON public."dashboardContent_mainmenu" USING btree (name_fa varchar_pattern_ops);


--
-- Name: dashboardContent_mainmenu_subCategory_id_37aea092; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX "dashboardContent_mainmenu_subCategory_id_37aea092" ON public."dashboardContent_mainmenu" USING btree ("subCategory_id");


--
-- Name: dashboardContent_subcategory_category_id_3e17a646; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX "dashboardContent_subcategory_category_id_3e17a646" ON public."dashboardContent_subcategory" USING btree (category_id);


--
-- Name: dashboardContent_subcategory_color_ffe955bf_like; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX "dashboardContent_subcategory_color_ffe955bf_like" ON public."dashboardContent_subcategory" USING btree (color varchar_pattern_ops);


--
-- Name: dashboardContent_subcategory_hoverIcon_87941389_like; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX "dashboardContent_subcategory_hoverIcon_87941389_like" ON public."dashboardContent_subcategory" USING btree ("hoverIcon" varchar_pattern_ops);


--
-- Name: dashboardContent_subcategory_icon_032768e5_like; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX "dashboardContent_subcategory_icon_032768e5_like" ON public."dashboardContent_subcategory" USING btree (icon varchar_pattern_ops);


--
-- Name: dashboardContent_subcategory_name_en_7dd45a94_like; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX "dashboardContent_subcategory_name_en_7dd45a94_like" ON public."dashboardContent_subcategory" USING btree (name_en varchar_pattern_ops);


--
-- Name: dashboardContent_subcategory_name_fa_9ff8cdbf_like; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX "dashboardContent_subcategory_name_fa_9ff8cdbf_like" ON public."dashboardContent_subcategory" USING btree (name_fa varchar_pattern_ops);


--
-- Name: dashboardContent_submenu_mainMenu_id_234eae16; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX "dashboardContent_submenu_mainMenu_id_234eae16" ON public."dashboardContent_submenu" USING btree ("mainMenu_id");


--
-- Name: dashboardContent_submenu_name_en_68a7f7fa_like; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX "dashboardContent_submenu_name_en_68a7f7fa_like" ON public."dashboardContent_submenu" USING btree (name_en varchar_pattern_ops);


--
-- Name: dashboardContent_submenu_name_fa_011a3b71_like; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX "dashboardContent_submenu_name_fa_011a3b71_like" ON public."dashboardContent_submenu" USING btree (name_fa varchar_pattern_ops);


--
-- Name: django_admin_log_content_type_id_c4bce8eb; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX django_admin_log_content_type_id_c4bce8eb ON public.django_admin_log USING btree (content_type_id);


--
-- Name: django_admin_log_user_id_c564eba6; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX django_admin_log_user_id_c564eba6 ON public.django_admin_log USING btree (user_id);


--
-- Name: django_session_expire_date_a5c62663; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX django_session_expire_date_a5c62663 ON public.django_session USING btree (expire_date);


--
-- Name: django_session_session_key_c0390e0f_like; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX django_session_session_key_c0390e0f_like ON public.django_session USING btree (session_key varchar_pattern_ops);


--
-- Name: mainwebsite_blogpost_category_id_89eed4db; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX mainwebsite_blogpost_category_id_89eed4db ON public.mainwebsite_blogpost USING btree (category_id);


--
-- Name: mainwebsite_blogpost_slug_48b9ae33_like; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX mainwebsite_blogpost_slug_48b9ae33_like ON public.mainwebsite_blogpost USING btree (slug varchar_pattern_ops);


--
-- Name: mainwebsite_blogpost_tags_blogpost_id_4e3362c0; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX mainwebsite_blogpost_tags_blogpost_id_4e3362c0 ON public.mainwebsite_blogpost_tags USING btree (blogpost_id);


--
-- Name: mainwebsite_blogpost_tags_tag_id_7f60ae8d; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX mainwebsite_blogpost_tags_tag_id_7f60ae8d ON public.mainwebsite_blogpost_tags USING btree (tag_id);


--
-- Name: mainwebsite_category_name_en_aae252c3_like; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX mainwebsite_category_name_en_aae252c3_like ON public.mainwebsite_category USING btree (name_en varchar_pattern_ops);


--
-- Name: mainwebsite_category_name_fa_caaed6b4_like; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX mainwebsite_category_name_fa_caaed6b4_like ON public.mainwebsite_category USING btree (name_fa varchar_pattern_ops);


--
-- Name: mainwebsite_category_slug_79b10c47_like; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX mainwebsite_category_slug_79b10c47_like ON public.mainwebsite_category USING btree (slug varchar_pattern_ops);


--
-- Name: mainwebsite_tag_name_en_c571127a_like; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX mainwebsite_tag_name_en_c571127a_like ON public.mainwebsite_tag USING btree (name_en varchar_pattern_ops);


--
-- Name: mainwebsite_tag_name_fa_a2a7ec43_like; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX mainwebsite_tag_name_fa_a2a7ec43_like ON public.mainwebsite_tag USING btree (name_fa varchar_pattern_ops);


--
-- Name: mainwebsite_tag_slug_8e04a9f4_like; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX mainwebsite_tag_slug_8e04a9f4_like ON public.mainwebsite_tag USING btree (slug varchar_pattern_ops);


--
-- Name: token_blacklist_outstandingtoken_jti_hex_d9bdf6f7_like; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX token_blacklist_outstandingtoken_jti_hex_d9bdf6f7_like ON public.token_blacklist_outstandingtoken USING btree (jti varchar_pattern_ops);


--
-- Name: token_blacklist_outstandingtoken_user_id_83bc629a; Type: INDEX; Schema: public; Owner: django
--

CREATE INDEX token_blacklist_outstandingtoken_user_id_83bc629a ON public.token_blacklist_outstandingtoken USING btree (user_id);


--
-- Name: auth_group_permissions auth_group_permissio_permission_id_84c5c92e_fk_auth_perm; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.auth_group_permissions
    ADD CONSTRAINT auth_group_permissio_permission_id_84c5c92e_fk_auth_perm FOREIGN KEY (permission_id) REFERENCES public.auth_permission(id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: auth_group_permissions auth_group_permissions_group_id_b120cbf9_fk_auth_group_id; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.auth_group_permissions
    ADD CONSTRAINT auth_group_permissions_group_id_b120cbf9_fk_auth_group_id FOREIGN KEY (group_id) REFERENCES public.auth_group(id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: auth_permission auth_permission_content_type_id_2f476e4b_fk_django_co; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.auth_permission
    ADD CONSTRAINT auth_permission_content_type_id_2f476e4b_fk_django_co FOREIGN KEY (content_type_id) REFERENCES public.django_content_type(id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: auth_user_groups auth_user_groups_group_id_97559544_fk_auth_group_id; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.auth_user_groups
    ADD CONSTRAINT auth_user_groups_group_id_97559544_fk_auth_group_id FOREIGN KEY (group_id) REFERENCES public.auth_group(id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: auth_user_groups auth_user_groups_user_id_6a12ed8b_fk_auth_user_id; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.auth_user_groups
    ADD CONSTRAINT auth_user_groups_user_id_6a12ed8b_fk_auth_user_id FOREIGN KEY (user_id) REFERENCES public.auth_user(id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: auth_user_user_permissions auth_user_user_permi_permission_id_1fbb5f2c_fk_auth_perm; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.auth_user_user_permissions
    ADD CONSTRAINT auth_user_user_permi_permission_id_1fbb5f2c_fk_auth_perm FOREIGN KEY (permission_id) REFERENCES public.auth_permission(id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: auth_user_user_permissions auth_user_user_permissions_user_id_a95ead1b_fk_auth_user_id; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.auth_user_user_permissions
    ADD CONSTRAINT auth_user_user_permissions_user_id_a95ead1b_fk_auth_user_id FOREIGN KEY (user_id) REFERENCES public.auth_user(id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: authtoken_token authtoken_token_user_id_35299eff_fk_auth_user_id; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.authtoken_token
    ADD CONSTRAINT authtoken_token_user_id_35299eff_fk_auth_user_id FOREIGN KEY (user_id) REFERENCES public.auth_user(id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: base_brandprofile base_brandprofile_company_id_dfb45fe3_fk_base_company__id; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_brandprofile
    ADD CONSTRAINT base_brandprofile_company_id_dfb45fe3_fk_base_company__id FOREIGN KEY (company_id) REFERENCES public.base_company(_id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: base_company base_company_user_id_0146f508_fk_auth_user_id; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_company
    ADD CONSTRAINT base_company_user_id_0146f508_fk_auth_user_id FOREIGN KEY (user_id) REFERENCES public.auth_user(id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: base_dataserie_questionnaire base_dataserie_quest_dataseries_id_b6c5cb97_fk_base_data; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_dataserie_questionnaire
    ADD CONSTRAINT base_dataserie_quest_dataseries_id_b6c5cb97_fk_base_data FOREIGN KEY (dataseries_id) REFERENCES public.base_dataseries(_id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: base_dataserie_questionnaire base_dataserie_quest_questionnaire_id_067c5957_fk_base_ques; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_dataserie_questionnaire
    ADD CONSTRAINT base_dataserie_quest_questionnaire_id_067c5957_fk_base_ques FOREIGN KEY (questionnaire_id) REFERENCES public.base_questionnaire(_id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: base_dataseries base_dataseries_brandprofile_id_0c4c871b_fk_base_bran; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_dataseries
    ADD CONSTRAINT base_dataseries_brandprofile_id_0c4c871b_fk_base_bran FOREIGN KEY (brandprofile_id) REFERENCES public.base_brandprofile(_id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: base_inbox base_inbox_receiver_id_8ea2822e_fk_auth_user_id; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_inbox
    ADD CONSTRAINT base_inbox_receiver_id_8ea2822e_fk_auth_user_id FOREIGN KEY (receiver_id) REFERENCES public.auth_user(id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: base_inbox base_inbox_sender_id_36f05c99_fk_auth_user_id; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_inbox
    ADD CONSTRAINT base_inbox_sender_id_36f05c99_fk_auth_user_id FOREIGN KEY (sender_id) REFERENCES public.auth_user(id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: base_initialsettingbrand base_initialsettingb_brandprofile_id_1d18f0eb_fk_base_bran; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_initialsettingbrand
    ADD CONSTRAINT base_initialsettingb_brandprofile_id_1d18f0eb_fk_base_bran FOREIGN KEY (brandprofile_id) REFERENCES public.base_brandprofile(_id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: base_initialsettingbrand base_initialsettingbrand_user_id_f1d3b383_fk_auth_user_id; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_initialsettingbrand
    ADD CONSTRAINT base_initialsettingbrand_user_id_f1d3b383_fk_auth_user_id FOREIGN KEY (user_id) REFERENCES public.auth_user(id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: base_payzarin base_payzarin_plan_id_4107d235_fk_base_plan__id; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_payzarin
    ADD CONSTRAINT base_payzarin_plan_id_4107d235_fk_base_plan__id FOREIGN KEY (plan_id) REFERENCES public.base_plan(_id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: base_payzarin base_payzarin_user_id_59e5a905_fk_auth_user_id; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_payzarin
    ADD CONSTRAINT base_payzarin_user_id_59e5a905_fk_auth_user_id FOREIGN KEY (user_id) REFERENCES public.auth_user(id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: base_questionaffiliateretails base_questionaffilia_dataseries_id_b2c7c65e_fk_base_data; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_questionaffiliateretails
    ADD CONSTRAINT base_questionaffilia_dataseries_id_b2c7c65e_fk_base_data FOREIGN KEY (dataseries_id) REFERENCES public.base_dataseries(_id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: base_questioncommiunications base_questioncommiun_dataseries_id_4d417297_fk_base_data; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_questioncommiunications
    ADD CONSTRAINT base_questioncommiun_dataseries_id_4d417297_fk_base_data FOREIGN KEY (dataseries_id) REFERENCES public.base_dataseries(_id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: base_questionfeedback base_questionfeedbac_dataseries_id_29664b53_fk_base_data; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_questionfeedback
    ADD CONSTRAINT base_questionfeedbac_dataseries_id_29664b53_fk_base_data FOREIGN KEY (dataseries_id) REFERENCES public.base_dataseries(_id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: base_questionnaire_answer base_questionnaire_a_dataseries_id_18b64759_fk_base_data; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_questionnaire_answer
    ADD CONSTRAINT base_questionnaire_a_dataseries_id_18b64759_fk_base_data FOREIGN KEY (dataseries_id) REFERENCES public.base_dataseries(_id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: base_questionnaire_answers base_questionnaire_a_dataseries_id_65b9019a_fk_base_data; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_questionnaire_answers
    ADD CONSTRAINT base_questionnaire_a_dataseries_id_65b9019a_fk_base_data FOREIGN KEY (dataseries_id) REFERENCES public.base_dataseries(_id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: base_questionnaire_answer base_questionnaire_a_questionnaireItems_i_2521cdd5_fk_base_ques; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_questionnaire_answer
    ADD CONSTRAINT "base_questionnaire_a_questionnaireItems_i_2521cdd5_fk_base_ques" FOREIGN KEY ("questionnaireItems_id") REFERENCES public.base_questionnaireitems(_id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: base_questionnaire_answers base_questionnaire_a_questionnaireItems_i_fabf2970_fk_base_ques; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_questionnaire_answers
    ADD CONSTRAINT "base_questionnaire_a_questionnaireItems_i_fabf2970_fk_base_ques" FOREIGN KEY ("questionnaireItems_id") REFERENCES public.base_questionnaireitems(_id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: base_questionnaireitems base_questionnaireit_questionnaire_id_77e22d8d_fk_base_ques; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_questionnaireitems
    ADD CONSTRAINT base_questionnaireit_questionnaire_id_77e22d8d_fk_base_ques FOREIGN KEY (questionnaire_id) REFERENCES public.base_questionnaire(_id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: base_questionoverview base_questionovervie_dataseries_id_f6aaac18_fk_base_data; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_questionoverview
    ADD CONSTRAINT base_questionovervie_dataseries_id_f6aaac18_fk_base_data FOREIGN KEY (dataseries_id) REFERENCES public.base_dataseries(_id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: base_questionsalesprocess base_questionsalespr_dataseries_id_7323a30a_fk_base_data; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_questionsalesprocess
    ADD CONSTRAINT base_questionsalespr_dataseries_id_7323a30a_fk_base_data FOREIGN KEY (dataseries_id) REFERENCES public.base_dataseries(_id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: base_questionsystemcapacity base_questionsystemc_dataseries_id_1180da08_fk_base_data; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_questionsystemcapacity
    ADD CONSTRAINT base_questionsystemc_dataseries_id_1180da08_fk_base_data FOREIGN KEY (dataseries_id) REFERENCES public.base_dataseries(_id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: base_report base_report_creator_id_5a37c182_fk_auth_user_id; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_report
    ADD CONSTRAINT base_report_creator_id_5a37c182_fk_auth_user_id FOREIGN KEY (creator_id) REFERENCES public.auth_user(id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: base_report_dataseries base_report_dataseri_dataseries_id_4e2931aa_fk_base_data; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_report_dataseries
    ADD CONSTRAINT base_report_dataseri_dataseries_id_4e2931aa_fk_base_data FOREIGN KEY (dataseries_id) REFERENCES public.base_dataseries(_id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: base_report_dataseries base_report_dataseries_report_id_f7799f89_fk_base_report__id; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_report_dataseries
    ADD CONSTRAINT base_report_dataseries_report_id_f7799f89_fk_base_report__id FOREIGN KEY (report_id) REFERENCES public.base_report(_id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: base_reportsection base_reportsection_report_id_662a2887_fk_base_report__id; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_reportsection
    ADD CONSTRAINT base_reportsection_report_id_662a2887_fk_base_report__id FOREIGN KEY (report_id) REFERENCES public.base_report(_id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: base_userprofile base_userprofile_user_id_f259b2d7_fk_auth_user_id; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.base_userprofile
    ADD CONSTRAINT base_userprofile_user_id_f259b2d7_fk_auth_user_id FOREIGN KEY (user_id) REFERENCES public.auth_user(id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: dashboardContent_content dashboardContent_con_subMenu_id_07002309_fk_dashboard; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public."dashboardContent_content"
    ADD CONSTRAINT "dashboardContent_con_subMenu_id_07002309_fk_dashboard" FOREIGN KEY ("subMenu_id") REFERENCES public."dashboardContent_submenu"(_id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: dashboardContent_mainmenu dashboardContent_mai_subCategory_id_37aea092_fk_dashboard; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public."dashboardContent_mainmenu"
    ADD CONSTRAINT "dashboardContent_mai_subCategory_id_37aea092_fk_dashboard" FOREIGN KEY ("subCategory_id") REFERENCES public."dashboardContent_subcategory"(_id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: dashboardContent_subcategory dashboardContent_sub_category_id_3e17a646_fk_dashboard; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public."dashboardContent_subcategory"
    ADD CONSTRAINT "dashboardContent_sub_category_id_3e17a646_fk_dashboard" FOREIGN KEY (category_id) REFERENCES public."dashboardContent_category"(_id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: dashboardContent_submenu dashboardContent_sub_mainMenu_id_234eae16_fk_dashboard; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public."dashboardContent_submenu"
    ADD CONSTRAINT "dashboardContent_sub_mainMenu_id_234eae16_fk_dashboard" FOREIGN KEY ("mainMenu_id") REFERENCES public."dashboardContent_mainmenu"(_id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: django_admin_log django_admin_log_content_type_id_c4bce8eb_fk_django_co; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.django_admin_log
    ADD CONSTRAINT django_admin_log_content_type_id_c4bce8eb_fk_django_co FOREIGN KEY (content_type_id) REFERENCES public.django_content_type(id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: django_admin_log django_admin_log_user_id_c564eba6_fk_auth_user_id; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.django_admin_log
    ADD CONSTRAINT django_admin_log_user_id_c564eba6_fk_auth_user_id FOREIGN KEY (user_id) REFERENCES public.auth_user(id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: mainwebsite_blogpost_tags mainwebsite_blogpost_blogpost_id_4e3362c0_fk_mainwebsi; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.mainwebsite_blogpost_tags
    ADD CONSTRAINT mainwebsite_blogpost_blogpost_id_4e3362c0_fk_mainwebsi FOREIGN KEY (blogpost_id) REFERENCES public.mainwebsite_blogpost(id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: mainwebsite_blogpost mainwebsite_blogpost_category_id_89eed4db_fk_mainwebsi; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.mainwebsite_blogpost
    ADD CONSTRAINT mainwebsite_blogpost_category_id_89eed4db_fk_mainwebsi FOREIGN KEY (category_id) REFERENCES public.mainwebsite_category(id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: mainwebsite_blogpost_tags mainwebsite_blogpost_tags_tag_id_7f60ae8d_fk_mainwebsite_tag_id; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.mainwebsite_blogpost_tags
    ADD CONSTRAINT mainwebsite_blogpost_tags_tag_id_7f60ae8d_fk_mainwebsite_tag_id FOREIGN KEY (tag_id) REFERENCES public.mainwebsite_tag(id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: token_blacklist_blacklistedtoken token_blacklist_blacklistedtoken_token_id_3cc7fe56_fk; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.token_blacklist_blacklistedtoken
    ADD CONSTRAINT token_blacklist_blacklistedtoken_token_id_3cc7fe56_fk FOREIGN KEY (token_id) REFERENCES public.token_blacklist_outstandingtoken(id) DEFERRABLE INITIALLY DEFERRED;


--
-- Name: token_blacklist_outstandingtoken token_blacklist_outs_user_id_83bc629a_fk_auth_user; Type: FK CONSTRAINT; Schema: public; Owner: django
--

ALTER TABLE ONLY public.token_blacklist_outstandingtoken
    ADD CONSTRAINT token_blacklist_outs_user_id_83bc629a_fk_auth_user FOREIGN KEY (user_id) REFERENCES public.auth_user(id) DEFERRABLE INITIALLY DEFERRED;


--
-- PostgreSQL database dump complete
--

