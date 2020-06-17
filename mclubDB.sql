--
-- PostgreSQL database dump
--

-- Dumped from database version 11.8 (Ubuntu 11.8-1.pgdg18.04+1)
-- Dumped by pg_dump version 11.8 (Ubuntu 11.8-1.pgdg18.04+1)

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
-- Name: advert_category_seq; Type: SEQUENCE; Schema: public; Owner: ibragim
--

CREATE SEQUENCE public.advert_category_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.advert_category_seq OWNER TO ibragim;

SET default_tablespace = '';

SET default_with_oids = false;

--
-- Name: advert_category; Type: TABLE; Schema: public; Owner: ibragim
--

CREATE TABLE public.advert_category (
    id integer DEFAULT nextval('public.advert_category_seq'::regclass) NOT NULL,
    name character varying(50) NOT NULL,
    parent_id integer
);


ALTER TABLE public.advert_category OWNER TO ibragim;

--
-- Name: adverts_advertid_seq; Type: SEQUENCE; Schema: public; Owner: ibragim
--

CREATE SEQUENCE public.adverts_advertid_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    MAXVALUE 2147483647
    CACHE 1;


ALTER TABLE public.adverts_advertid_seq OWNER TO ibragim;

--
-- Name: adverts; Type: TABLE; Schema: public; Owner: ibragim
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


ALTER TABLE public.adverts OWNER TO ibragim;

--
-- Name: auth; Type: TABLE; Schema: public; Owner: ibragim
--

CREATE TABLE public.auth (
    userid integer NOT NULL,
    password character varying(64) NOT NULL
);


ALTER TABLE public.auth OWNER TO ibragim;

--
-- Name: confirmation_codes; Type: TABLE; Schema: public; Owner: ibragim
--

CREATE TABLE public.confirmation_codes (
    type integer NOT NULL,
    code character varying(64) NOT NULL,
    userid integer NOT NULL
);


ALTER TABLE public.confirmation_codes OWNER TO ibragim;

--
-- Name: jwt_id_seq; Type: SEQUENCE; Schema: public; Owner: ibragim
--

CREATE SEQUENCE public.jwt_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.jwt_id_seq OWNER TO ibragim;

--
-- Name: jwt_blacklist; Type: TABLE; Schema: public; Owner: ibragim
--

CREATE TABLE public.jwt_blacklist (
    id integer DEFAULT nextval('public.jwt_id_seq'::regclass) NOT NULL,
    jwt text NOT NULL,
    creation_date date NOT NULL
);


ALTER TABLE public.jwt_blacklist OWNER TO ibragim;

--
-- Name: user_role; Type: TABLE; Schema: public; Owner: ibragim
--

CREATE TABLE public.user_role (
    userid integer NOT NULL,
    role integer DEFAULT 0 NOT NULL
);


ALTER TABLE public.user_role OWNER TO ibragim;

--
-- Name: users_userid_seq; Type: SEQUENCE; Schema: public; Owner: ibragim
--

CREATE SEQUENCE public.users_userid_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    MAXVALUE 2147483647
    CACHE 1;


ALTER TABLE public.users_userid_seq OWNER TO ibragim;

--
-- Name: users; Type: TABLE; Schema: public; Owner: ibragim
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


ALTER TABLE public.users OWNER TO ibragim;

--
-- Name: advert_category advert_category_pkey; Type: CONSTRAINT; Schema: public; Owner: ibragim
--

ALTER TABLE ONLY public.advert_category
    ADD CONSTRAINT advert_category_pkey PRIMARY KEY (id);


--
-- Name: adverts adverts_pkey; Type: CONSTRAINT; Schema: public; Owner: ibragim
--

ALTER TABLE ONLY public.adverts
    ADD CONSTRAINT adverts_pkey PRIMARY KEY (advertid);


--
-- Name: jwt_blacklist jwt_blacklist_pkey; Type: CONSTRAINT; Schema: public; Owner: ibragim
--

ALTER TABLE ONLY public.jwt_blacklist
    ADD CONSTRAINT jwt_blacklist_pkey PRIMARY KEY (id);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: ibragim
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (userid);


--
-- Name: idx_fts_doc_vec; Type: INDEX; Schema: public; Owner: ibragim
--

CREATE INDEX idx_fts_doc_vec ON public.adverts USING gin (document_vectors);


--
-- Name: SEQUENCE advert_category_seq; Type: ACL; Schema: public; Owner: ibragim
--

GRANT ALL ON SEQUENCE public.advert_category_seq TO mclub;


--
-- Name: TABLE advert_category; Type: ACL; Schema: public; Owner: ibragim
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.advert_category TO mclub;


--
-- Name: SEQUENCE adverts_advertid_seq; Type: ACL; Schema: public; Owner: ibragim
--

GRANT SELECT,UPDATE ON SEQUENCE public.adverts_advertid_seq TO mclub;


--
-- Name: TABLE adverts; Type: ACL; Schema: public; Owner: ibragim
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.adverts TO mclub;


--
-- Name: TABLE auth; Type: ACL; Schema: public; Owner: ibragim
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.auth TO mclub;


--
-- Name: TABLE confirmation_codes; Type: ACL; Schema: public; Owner: ibragim
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.confirmation_codes TO mclub;


--
-- Name: SEQUENCE jwt_id_seq; Type: ACL; Schema: public; Owner: ibragim
--

GRANT SELECT,UPDATE ON SEQUENCE public.jwt_id_seq TO mclub;


--
-- Name: TABLE jwt_blacklist; Type: ACL; Schema: public; Owner: ibragim
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.jwt_blacklist TO mclub;


--
-- Name: TABLE user_role; Type: ACL; Schema: public; Owner: ibragim
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.user_role TO mclub;


--
-- Name: SEQUENCE users_userid_seq; Type: ACL; Schema: public; Owner: ibragim
--

GRANT SELECT,UPDATE ON SEQUENCE public.users_userid_seq TO mclub;


--
-- Name: TABLE users; Type: ACL; Schema: public; Owner: ibragim
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.users TO mclub;


--
-- PostgreSQL database dump complete
--

