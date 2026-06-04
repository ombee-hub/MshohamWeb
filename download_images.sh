#!/usr/bin/env bash
# Downloads all source images from static.wixstatic.com into organized folders.
set -u
B="https://static.wixstatic.com/media/"
get () { curl -s -o "$2" "${B}$1" && echo "OK  $2" || echo "FAIL $2"; }

# --- General / brand ---
get "dba4fb_8a908f85ef4046b9b6a1afb6ee49ea7a~mv2.png" assets/images/logo.png
get "dba4fb_55ad59653a724eaeacc9c58ce0ed3908~mv2.jpg" assets/images/general/home-hero-1.jpg
get "dba4fb_0527d953fcf14b55ac6d94b20146118e~mv2.png" assets/images/general/home-feature.png
get "dba4fb_15722db5bd9d4e93b4d03d2ac5353ea7~mv2.png" assets/images/general/news-6mango.png
get "dba4fb_a0265deea9854d5280a1bac39c92c1d3~mv2.jpg" assets/images/general/home-2.jpg
get "dba4fb_5523c8df7b7e4cb2b6a9a4ef7506e3a2~mv2.jpg" assets/images/general/home-3.jpg
get "dba4fb_13391bfa4c054204ab79609674ce190e~mv2.jpg" assets/images/general/home-4.jpg
get "dba4fb_e57d18e5b51545588d27fc76179dd122~mv2.jpg" assets/images/general/home-5.jpg
get "dba4fb_4c9b1b53aede47bcbc072c89190c54bc~mv2.png" assets/images/general/availability-2025.png

# --- Category thumbnails ---
get "dba4fb_cdc9b339e5f0491d8dc82218de069376~mv2.png" assets/images/lychee/cat-lychee.png
get "dba4fb_244d42a3ec1d4519bca1e7e6ca6e96b4~mv2.png" assets/images/orri/cat-orri.png
get "dba4fb_e2791fc0a78e4165ae70fc09fd4832da~mv2.png" assets/images/pomegranate/cat-pomegranate.png
get "dba4fb_8c9a378185c94a16ae737cf4c651b8f7~mv2.png" assets/images/mango/cat-mango.png

# --- Icons ---
get "dba4fb_67626abc58f348b682c2f4e2159eb78b~mv2.png" assets/images/icons/whatsapp.png
get "dba4fb_bbedec2c623549eab1240e79b310dedc~mv2.png" assets/images/icons/email.png
get "dba4fb_df6b398398194fe5afa9f5d0703d0579~mv2.png" assets/images/icons/misc1.png
get "dba4fb_70300239b7d94468bc2b445afc880d18~mv2.png" assets/images/icons/submit.png

# --- Mango ---
get "dba4fb_f5ad7cd8381f4138808a343b5da7533d~mv2.jpg" assets/images/mango/mango-hero.jpg
get "dba4fb_12c855bc0b954f99b1dd83f334dd4cde~mv2.jpg" assets/images/mango/aya-growing.jpg
get "dba4fb_240f5891eedc451781175fd3b448c99d~mv2.jpg" assets/images/mango/aya-packing.jpg
get "dba4fb_cd7f9abd260f4f5294dfdca8a8c8e5ef~mv2.jpg" assets/images/mango/aya-look.jpg
get "dba4fb_51a65d1eda3f43a38eb9e84fb2a4df20~mv2.jpg" assets/images/mango/shelly-growing.jpg
get "dba4fb_018713fd5ffe436cbb5ba5dbf8e1092b~mv2.jpg" assets/images/mango/shelly-marketing.jpg
get "dba4fb_5f83ce6cc44d4f359e26fdf983d05cc1~mv2.jpg" assets/images/mango/shelly-look.jpg
get "dba4fb_f7221e9f618c4a3992031461a794f12e~mv2.jpg" assets/images/mango/kasturi-growing.jpg
get "dba4fb_3f43505454944953854609c659fc4305~mv2.jpg" assets/images/mango/kasturi-packing.jpg
get "dba4fb_f253167083594a59b5f5b0705c96dda9~mv2.jpg" assets/images/mango/kasturi-look.jpg
get "dba4fb_26b5da4b59764da0ba6ed6abfeebfd1c~mv2.jpg" assets/images/mango/maya-growing.jpg
get "dba4fb_3fdd44613bfd4a36bb2bd8e01e93827c~mv2.jpg" assets/images/mango/maya-packing.jpg
get "dba4fb_2e50f5f11d4c45eab55bd5372b3488e1~mv2.jpg" assets/images/mango/maya-look.jpg
get "dba4fb_09153b196b174538a238f3be0993dbf6~mv2.jpg" assets/images/mango/noa-growing.jpg
get "dba4fb_5fd87966c6ee4250868fae0e98fa6d9b~mv2.jpg" assets/images/mango/noa-packing.jpg
get "dba4fb_50358e3dc6d84f9c8a692e20d3b61c46~mv2.jpg" assets/images/mango/noa-look.jpg
get "dba4fb_2fb8acd5d025474fb3643dd865a29fab~mv2.jpg" assets/images/mango/kent-growing.jpg
get "dba4fb_e38b65bfcf974b39aa0ec890750cde27~mv2.jpg" assets/images/mango/kent-packing.jpg
get "dba4fb_95977dc3c6bb4f638d105356fafec476~mv2.jpg" assets/images/mango/kent-look.jpg
get "dba4fb_b2fc214845c746eb8607b69572532695~mv2.jpg" assets/images/mango/keitt-growing.jpg
get "dba4fb_4da129bbb8cf473ba667dc932b880529~mv2.jpg" assets/images/mango/keitt-packing.jpg
get "dba4fb_bcd7fb90fb7c4fd990d3e00fa810f81c~mv2.jpg" assets/images/mango/keitt-look.jpg
get "dba4fb_a25fc34fb203459ea20870bf21cdd967~mv2.jpg" assets/images/mango/david-growing.jpg
get "dba4fb_45ef27dfaeb444feae4ff1ad8d35fb37~mv2.jpg" assets/images/mango/david-packing.jpg
get "dba4fb_c1248ddc29e84ba4a8d87d8dd3f0573b~mv2.jpg" assets/images/mango/david-look.jpg

# --- Pomegranate ---
get "dba4fb_d5c898ff726342c8b36eb4ae0011c676~mv2.jpg" assets/images/pomegranate/pomegranate-hero.jpg
get "dba4fb_4f09c96d5528444883825bd8a1dddeab~mv2.jpg" assets/images/pomegranate/emek-growing.jpg
get "dba4fb_e3c459d0b9d34a4da0103980af94e238~mv2.jpg" assets/images/pomegranate/emek-packing.jpg
get "dba4fb_9b86395990d047218ad64c86cc9a04df~mv2.jpg" assets/images/pomegranate/emek-look.jpg
get "dba4fb_254cac1c6d214958a1a9ed68125cc3ce~mv2.jpg" assets/images/pomegranate/neta-growing.jpg
get "dba4fb_f3750fac63cd44ddba11a694be4277dd~mv2.jpg" assets/images/pomegranate/neta-packing.jpg
get "dba4fb_50b6fc0a9c414b268101a9468f1dc547~mv2.jpg" assets/images/pomegranate/neta-look.jpg
get "dba4fb_7465b36da99b41b78d8542289fcaa21f~mv2.jpg" assets/images/pomegranate/wonderful-growing.jpg
get "dba4fb_5d5ede862f5f4c6b855e79ad9b678ea3~mv2.jpg" assets/images/pomegranate/wonderful-packing.jpg
get "dba4fb_7709ec8afa1144f6a4be7090f67986c5~mv2.jpg" assets/images/pomegranate/wonderful-look.jpg

# --- Orri ---
get "dba4fb_dfe846065c9546f1a57e2ec2e2bb4016~mv2.jpg" assets/images/orri/orri-1.jpg
get "dba4fb_cf4316e338dd439390b6307423db765c~mv2.jpg" assets/images/orri/orri-2.jpg
get "dba4fb_fd9fe6fd927641ba9d650d70cbfa1457~mv2.jpg" assets/images/orri/orri-3.jpg

# --- Lychee ---
get "dba4fb_ad517d3e9b804c6ca759267d49111de4~mv2.jpg" assets/images/lychee/lychee-hero.jpg
get "dba4fb_7c5b406a374a4931a053bc3ad137c481~mv2.png" assets/images/lychee/lychee-2.png
get "dba4fb_5762acbf57f84947813cf3dc87a21ad7~mv2.png" assets/images/lychee/lychee-3.png
get "dba4fb_0168959dbcd540438ed377bc35491acf~mv2.png" assets/images/lychee/lychee-4.png

# --- About ---
get "dba4fb_34638583e79e486990c7d664b303aaca~mv2.jpg" assets/images/about/about-1.jpg
get "dba4fb_314f51286e064427b3b51f8328313da5~mv2.png" assets/images/about/about-2.png
get "dba4fb_59ba8f50478941489e23f9f24d56f821~mv2.jpg" assets/images/about/about-3.jpg
get "dba4fb_2d35c638acc74e0599502091e564bd90~mv2.jpg" assets/images/about/about-4.jpg
get "dba4fb_287927ff58ff43b39de9a91c1f011a6a~mv2.jpg" assets/images/about/about-5.jpg
get "dba4fb_e30c071832c14a2ca9b9b83d822ab08b~mv2.jpg" assets/images/about/about-6.jpg
get "dba4fb_0f8d4f8f0d294694bb9a7ffcddc65fe2~mv2.jpg" assets/images/about/about-7.jpg
get "dba4fb_69135ca3219e4ad29da84288cf154b7e~mv2.jpg" assets/images/about/about-8.jpg
get "dba4fb_c9d55f431c1b496bb2812fec65fe7f61~mv2.jpg" assets/images/about/about-9.jpg
get "dba4fb_d2805c6406d94d849568735efed30c39~mv2.jpg" assets/images/about/about-10.jpg
get "dba4fb_f033509e602340b3a3eaf3af48bc0288~mv2.jpg" assets/images/about/contact-header.jpg
get "dba4fb_a33d6ed865964e5f96936026aeeb42f9~mv2.png" assets/images/about/team.png

# --- Standards / certifications ---
get "dba4fb_26fa046e02cd44ac96b42d4abf97dc75~mv2.png" assets/images/standards/cert-1.png
get "dba4fb_ce045efa37ea40d39c0f78ca4e78896e~mv2.png" assets/images/standards/cert-2.png
get "dba4fb_b54012463cb34eee914cdc4a39b95db3~mv2.png" assets/images/standards/cert-3.png
get "dba4fb_426cf5038aec48ceab9a92c1c7555b6e~mv2.png" assets/images/standards/cert-4.png
get "dba4fb_7a6a0c770eb9431282edd63a9a721a2d~mv2.jpg" assets/images/standards/standards-1.jpg
get "dba4fb_52a95bac851345e6a54a72f909939796~mv2.png" assets/images/standards/cert-5.png

echo "DONE"