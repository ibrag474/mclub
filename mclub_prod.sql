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
    title character varying(200),
    description text,
    category integer NOT NULL,
    priceincents integer NOT NULL,
    userid integer NOT NULL,
    document_vectors tsvector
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

COPY public.adverts (advertid, title, description, category, priceincents, userid, document_vectors) FROM stdin;
2	Kartoninė buda šuniui	Kartoninės budos jūsų šuniui.	0	3000	5	'buda':2 'budo':5 'jūsų':6 'kartoninė':1,4 'šuniui':3,7
\.


--
-- Data for Name: auth; Type: TABLE DATA; Schema: public; Owner: mclub
--

COPY public.auth (userid, password) FROM stdin;
23	$2b$10$ew/UtAxoRfHCDTWjWAKMeeHE3xmECeOCxlixVuOl.roXgqlheaFF2
5	$2b$10$kRwlAe1Rs6GR0MpkhQ3qKe/aNDf04z.lLNn5jeTb5a0/569GYNZwS
\.


--
-- Data for Name: confirmation_codes; Type: TABLE DATA; Schema: public; Owner: mclub
--

COPY public.confirmation_codes (type, code, userid) FROM stdin;
0	f2d715542e00096b2cf6d1a0122766ea6fa8bf84ff119f9804f446970f243d1b	6
0	e30d037372beb378feea2bc52bc37f62d56517dec38449f34fb3fdf7511f0e52	7
0	3b1e828c80ea4d79d1ddfb8fd68027613398e6088ec9fb3c7c67c1991cc83ef8	8
0	d3a2ad504419c316442f450919ecb4b55344ccc363727a492c1d42c15e8cb45a	9
0	66c45543d91e82ef5662767154f0fe37f3d22cfeeedb30de1a9d89dd37dda51d	10
0	ab0b54d8d1ccfe946eabec2ef8c719592fb8bb8a011ed224efaee41370cf3ccb	11
0	13039f1912248af260ab67db6c97008e79b2bf77f1d11ee4549afe8e5e740253	12
0	2c5b894e05c2a7680df2c04677acf9674b96bf55801e9f20afac329b1f95abc1	13
0	ec795724be8bf59e107b21e7012827148d4c881aa18c74bc42cfc1d45fe16814	14
0	78a415f22c9924689217524524309c6a6f0bea01fb656325a422ccef3cafa4ac	15
0	fc31dc13a04463e6afbf9f7069a0270ae96a1b73a02e48f6f0a773e573da840a	16
0	0c9d56b416b84d2f8fdad2907a7b0be0f093c34cf0d87e5ced41b695ed3f5dfb	17
0	c684b2a308ffa3b6207d1a071aec53e6c0a835e04b5cd5120484151211215cda	18
0	d5b840bf84ca8fe89e2c7d7aef98d6377fa111253538d3f37682a23330ae3dd6	19
\.


--
-- Data for Name: jwt_blacklist; Type: TABLE DATA; Schema: public; Owner: mclub
--

COPY public.jwt_blacklist (id, jwt, creation_date) FROM stdin;
1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyaWQiOjIwLCJpYXQiOjE1ODY4NzkyNTMsImV4cCI6MTU4Njg4OTE1M30.ztItaukP34CvaU4sFlDMXVmSz7B7OWjhyWpq1aGprwU	2020-04-14
2	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyaWQiOjIxLCJpYXQiOjE1ODY4ODEyNjcsImV4cCI6MTU4Njg5MTE2N30.64S_CujmiejUU0TzylEzRgT9sSnP5OuHNr9yxwKgMl4	2020-04-14
3	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyaWQiOjIyLCJpYXQiOjE1ODY4ODEzODksImV4cCI6MTU4Njg5MTI4OX0.zNThlGYJ7tIxr2Ih8qWOnDoj80WulXZq7FUE2Z-HdIg	2020-04-14
\.


--
-- Data for Name: user_role; Type: TABLE DATA; Schema: public; Owner: mclub
--

COPY public.user_role (userid, role) FROM stdin;
5	0
23	0
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: mclub
--

COPY public.users (userid, name, surname, regdate, email, phone, email_confirmed) FROM stdin;
5	Ibragim	Šabanovič	2020-03-05 21:03:58.072933+02	ibragimsabanovic91@gmail.com	+37061413004	t
23	Jevgenij	Safarevič	2020-04-14 19:26:56.877849+03	jevgenij.s@inbox.lt	861935386	t
\.


--
-- Name: advert_category_seq; Type: SEQUENCE SET; Schema: public; Owner: mclub
--

SELECT pg_catalog.setval('public.advert_category_seq', 1, false);


--
-- Name: adverts_advertid_seq; Type: SEQUENCE SET; Schema: public; Owner: mclub
--

SELECT pg_catalog.setval('public.adverts_advertid_seq', 5, true);


--
-- Name: jwt_id_seq; Type: SEQUENCE SET; Schema: public; Owner: mclub
--

SELECT pg_catalog.setval('public.jwt_id_seq', 3, true);


--
-- Name: users_userid_seq; Type: SEQUENCE SET; Schema: public; Owner: mclub
--

SELECT pg_catalog.setval('public.users_userid_seq', 23, true);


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

