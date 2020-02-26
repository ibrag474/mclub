--
-- PostgreSQL database dump
--

-- Dumped from database version 11.6 (Ubuntu 11.6-1.pgdg18.04+1)
-- Dumped by pg_dump version 11.6 (Ubuntu 11.6-1.pgdg18.04+1)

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

SET default_tablespace = '';

SET default_with_oids = false;

--
-- Name: adverts; Type: TABLE; Schema: public; Owner: ibragim
--

CREATE TABLE public.adverts (
    advertid integer NOT NULL,
    title character varying(200),
    description text,
    category integer NOT NULL,
    priceincents integer NOT NULL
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
-- Name: user_role; Type: TABLE; Schema: public; Owner: ibragim
--

CREATE TABLE public.user_role (
    userid integer NOT NULL,
    role integer DEFAULT 0 NOT NULL
);


ALTER TABLE public.user_role OWNER TO ibragim;

--
-- Name: users; Type: TABLE; Schema: public; Owner: ibragim
--

CREATE TABLE public.users (
    userid integer NOT NULL,
    name character varying(100) NOT NULL,
    surname character varying(100) NOT NULL,
    regdate timestamp with time zone,
    email character varying(320)
);


ALTER TABLE public.users OWNER TO ibragim;

--
-- Name: adverts adverts_pkey; Type: CONSTRAINT; Schema: public; Owner: ibragim
--

ALTER TABLE ONLY public.adverts
    ADD CONSTRAINT adverts_pkey PRIMARY KEY (advertid);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: ibragim
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (userid);


--
-- PostgreSQL database dump complete
--

