--
-- PostgreSQL database dump
--

-- Dumped from database version 10.12 (Ubuntu 10.12-0ubuntu0.18.04.1)
-- Dumped by pg_dump version 10.12 (Ubuntu 10.12-0ubuntu0.18.04.1)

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

--
-- Name: plpgsql; Type: EXTENSION; Schema: -; Owner: 
--

CREATE EXTENSION IF NOT EXISTS plpgsql WITH SCHEMA pg_catalog;


--
-- Name: EXTENSION plpgsql; Type: COMMENT; Schema: -; Owner: 
--

COMMENT ON EXTENSION plpgsql IS 'PL/pgSQL procedural language';


--
-- Name: advert_category_seq; Type: SEQUENCE; Schema: public; Owner: mclub
--

CREATE SEQUENCE public.advert_category_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.advert_category_seq OWNER TO mclub;

SET default_tablespace = '';

SET default_with_oids = false;

--
-- Name: advert_category; Type: TABLE; Schema: public; Owner: mclub
--

CREATE TABLE public.advert_category (
    id integer DEFAULT nextval('public.advert_category_seq'::regclass) NOT NULL,
    name character varying(50) NOT NULL,
    parent_id integer
);


ALTER TABLE public.advert_category OWNER TO mclub;

--
-- Name: adverts_advertid_seq; Type: SEQUENCE; Schema: public; Owner: mclub
--

CREATE SEQUENCE public.adverts_advertid_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    MAXVALUE 2147483647
    CACHE 1;


ALTER TABLE public.adverts_advertid_seq OWNER TO mclub;

--
-- Name: adverts; Type: TABLE; Schema: public; Owner: mclub
--

CREATE TABLE public.adverts (
    advertid integer DEFAULT nextval('public.adverts_advertid_seq'::regclass) NOT NULL,
    title character varying(200) NOT NULL,
    description text,
    category_id integer NOT NULL,
    priceincents integer NOT NULL,
    userid integer NOT NULL,
    document_vectors tsvector,
    city character varying(50),
    uploaddate timestamp with time zone
);


ALTER TABLE public.adverts OWNER TO mclub;

--
-- Name: auth; Type: TABLE; Schema: public; Owner: mclub
--

CREATE TABLE public.auth (
    userid integer NOT NULL,
    password character varying(64) NOT NULL
);


ALTER TABLE public.auth OWNER TO mclub;

--
-- Name: confirmation_codes; Type: TABLE; Schema: public; Owner: mclub
--

CREATE TABLE public.confirmation_codes (
    type integer NOT NULL,
    code character varying(64) NOT NULL,
    userid integer NOT NULL
);


ALTER TABLE public.confirmation_codes OWNER TO mclub;

--
-- Name: jwt_id_seq; Type: SEQUENCE; Schema: public; Owner: mclub
--

CREATE SEQUENCE public.jwt_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.jwt_id_seq OWNER TO mclub;

--
-- Name: jwt_blacklist; Type: TABLE; Schema: public; Owner: mclub
--

CREATE TABLE public.jwt_blacklist (
    id integer DEFAULT nextval('public.jwt_id_seq'::regclass) NOT NULL,
    jwt text NOT NULL,
    creation_date date NOT NULL
);


ALTER TABLE public.jwt_blacklist OWNER TO mclub;

--
-- Name: user_role; Type: TABLE; Schema: public; Owner: mclub
--

CREATE TABLE public.user_role (
    userid integer NOT NULL,
    role integer DEFAULT 0 NOT NULL
);


ALTER TABLE public.user_role OWNER TO mclub;

--
-- Name: users_userid_seq; Type: SEQUENCE; Schema: public; Owner: mclub
--

CREATE SEQUENCE public.users_userid_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    MAXVALUE 2147483647
    CACHE 1;


ALTER TABLE public.users_userid_seq OWNER TO mclub;

--
-- Name: users; Type: TABLE; Schema: public; Owner: mclub
--

CREATE TABLE public.users (
    userid integer DEFAULT nextval('public.users_userid_seq'::regclass) NOT NULL,
    name character varying(100) NOT NULL,
    surname character varying(100) NOT NULL,
    regdate timestamp with time zone,
    email character varying(320),
    phone character varying(20) NOT NULL,
    email_confirmed boolean DEFAULT false NOT NULL
);


ALTER TABLE public.users OWNER TO mclub;

--
-- Data for Name: advert_category; Type: TABLE DATA; Schema: public; Owner: mclub
--

COPY public.advert_category (id, name, parent_id) FROM stdin;
\.


--
-- Data for Name: adverts; Type: TABLE DATA; Schema: public; Owner: mclub
--

COPY public.adverts (advertid, title, description, category_id, priceincents, userid, document_vectors, city, uploaddate) FROM stdin;
\.


--
-- Data for Name: auth; Type: TABLE DATA; Schema: public; Owner: mclub
--

COPY public.auth (userid, password) FROM stdin;
1	$2b$10$foae.pefXl088l3TqHhp4e11wSy5upNaPNjaMgcyS.UJmcLsY.26.
\.


--
-- Data for Name: confirmation_codes; Type: TABLE DATA; Schema: public; Owner: mclub
--

COPY public.confirmation_codes (type, code, userid) FROM stdin;
\.


--
-- Data for Name: jwt_blacklist; Type: TABLE DATA; Schema: public; Owner: mclub
--

COPY public.jwt_blacklist (id, jwt, creation_date) FROM stdin;
\.


--
-- Data for Name: user_role; Type: TABLE DATA; Schema: public; Owner: mclub
--

COPY public.user_role (userid, role) FROM stdin;
1	0
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: mclub
--

COPY public.users (userid, name, surname, regdate, email, phone, email_confirmed) FROM stdin;
1	Ibragim	Šabanovič	2020-06-17 22:53:04.419136+03	ibragimsabanovic91@gmail.com	+37061413004	t
\.


--
-- Name: advert_category_seq; Type: SEQUENCE SET; Schema: public; Owner: mclub
--

SELECT pg_catalog.setval('public.advert_category_seq', 1, false);


--
-- Name: adverts_advertid_seq; Type: SEQUENCE SET; Schema: public; Owner: mclub
--

SELECT pg_catalog.setval('public.adverts_advertid_seq', 1, false);


--
-- Name: jwt_id_seq; Type: SEQUENCE SET; Schema: public; Owner: mclub
--

SELECT pg_catalog.setval('public.jwt_id_seq', 1, false);


--
-- Name: users_userid_seq; Type: SEQUENCE SET; Schema: public; Owner: mclub
--

SELECT pg_catalog.setval('public.users_userid_seq', 1, false);


--
-- Name: advert_category advert_category_pkey; Type: CONSTRAINT; Schema: public; Owner: mclub
--

ALTER TABLE ONLY public.advert_category
    ADD CONSTRAINT advert_category_pkey PRIMARY KEY (id);


--
-- Name: adverts adverts_pkey; Type: CONSTRAINT; Schema: public; Owner: mclub
--

ALTER TABLE ONLY public.adverts
    ADD CONSTRAINT adverts_pkey PRIMARY KEY (advertid);


--
-- Name: jwt_blacklist jwt_blacklist_pkey; Type: CONSTRAINT; Schema: public; Owner: mclub
--

ALTER TABLE ONLY public.jwt_blacklist
    ADD CONSTRAINT jwt_blacklist_pkey PRIMARY KEY (id);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: mclub
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (userid);


--
-- Name: idx_fts_doc_vec; Type: INDEX; Schema: public; Owner: mclub
--

CREATE INDEX idx_fts_doc_vec ON public.adverts USING gin (document_vectors);


--
-- Name: SEQUENCE advert_category_seq; Type: ACL; Schema: public; Owner: mclub
--

GRANT ALL ON SEQUENCE public.advert_category_seq TO userapi;


--
-- Name: TABLE advert_category; Type: ACL; Schema: public; Owner: mclub
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.advert_category TO userapi;


--
-- Name: SEQUENCE adverts_advertid_seq; Type: ACL; Schema: public; Owner: mclub
--

GRANT SELECT,UPDATE ON SEQUENCE public.adverts_advertid_seq TO userapi;


--
-- Name: TABLE adverts; Type: ACL; Schema: public; Owner: mclub
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.adverts TO userapi;


--
-- Name: TABLE auth; Type: ACL; Schema: public; Owner: mclub
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.auth TO userapi;


--
-- Name: TABLE confirmation_codes; Type: ACL; Schema: public; Owner: mclub
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.confirmation_codes TO userapi;


--
-- Name: SEQUENCE jwt_id_seq; Type: ACL; Schema: public; Owner: mclub
--

GRANT SELECT,UPDATE ON SEQUENCE public.jwt_id_seq TO userapi;


--
-- Name: TABLE jwt_blacklist; Type: ACL; Schema: public; Owner: mclub
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.jwt_blacklist TO userapi;


--
-- Name: TABLE user_role; Type: ACL; Schema: public; Owner: mclub
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.user_role TO userapi;


--
-- Name: SEQUENCE users_userid_seq; Type: ACL; Schema: public; Owner: mclub
--

GRANT ALL ON SEQUENCE public.users_userid_seq TO userapi;


--
-- Name: TABLE users; Type: ACL; Schema: public; Owner: mclub
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.users TO userapi;


--
-- Name: DEFAULT PRIVILEGES FOR TABLES; Type: DEFAULT ACL; Schema: public; Owner: userapi
--

ALTER DEFAULT PRIVILEGES FOR ROLE userapi IN SCHEMA public REVOKE ALL ON TABLES  FROM userapi;
ALTER DEFAULT PRIVILEGES FOR ROLE userapi IN SCHEMA public GRANT SELECT,INSERT,DELETE,UPDATE ON TABLES  TO userapi;


--
-- PostgreSQL database dump complete
--

