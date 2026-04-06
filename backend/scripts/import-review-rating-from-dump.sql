-- Table structure for table `trng_user_review_rating_tbl`
--

CREATE TABLE IF NOT EXISTS `trng_user_review_rating_tbl` (
  `rating_id` int(11) NOT NULL,
  `username` varchar(556) DEFAULT NULL,
  `user_image` varchar(255) DEFAULT NULL,
  `rating` int(11) DEFAULT NULL,
  `course_id` int(11) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `phone` varchar(21) DEFAULT NULL,
  `description` varchar(1024) DEFAULT NULL,
  `rating_date` varchar(556) DEFAULT NULL,
  `review_status` int(11) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_general_ci;

--
-- Dumping data for table `trng_user_review_rating_tbl`
--

INSERT IGNORE INTO `trng_user_review_rating_tbl` (`rating_id`, `username`, `user_image`, `rating`, `course_id`, `email`, `phone`, `description`, `rating_date`, `review_status`) VALUES
(3, 'Vishal Sharma', NULL, 2, 4, 'shiv@gmail.com', '9910622487', 'It was a great learning exeprience as all the real life examples taken.A friendly informative experience given by SF..', '2023-11-07 07:00:08', 1),
(7, 'ITC Labs,Mohali', NULL, 4, 4, 'mayank@gmail.com', '991651616616', 'SF trainings help our employees to increase their knowldge of testing and calibration by giving custoized training in our organization.', '2023-11-07 16:26:37', 1),
(8, 'Shivani Sharma', NULL, 1, 4, 'test@gmail.com', '9910622487', 'I did ISO 9001 Lead Auditor course from SF. It not only increased  my knowledge of ISO 9001 but also given me add on advantage of using DMS. Thanks to SF', '2023-11-07 16:27:27', 0),
(9, 'Jaiprakash Singh', NULL, 5, 2, 'jai.eurotechsolutions@gmail.com', '9910622487', 'I did ISO 9001 Lead Auditor course from SF. It not only increased  my knowledge of ISO 9001 but also...	', '2023-11-08 10:57:17', 1),
(10, 'Nikhil Arora', NULL, 5, 2, 'bdm@eurocert.in', '9779665056', 'ISO 9001 Lead Auditor Course ', '2023-11-10 13:08:22', 0),
(11, 'Nikhil Arora', NULL, 4, 2, 'bdm@eurocert.in', '9779665056', 'ISO 9001 Lead Auditor Course ', '2023-11-10 13:18:01', 0),
(13, 'SRIRAAG AVASARALA', NULL, 5, 20, 'sriraagavasarala@gmail.com', NULL, 'The training was well conducted. I would definitely recommend this to my peers. ', '2024-03-06 21:19:58', 1),
(14, 'SRIRAAG AVASARALA', NULL, 5, 20, 'sriraagavasarala@gmail.com', NULL, 'The training was well conducted. I would definitely recommend this to my peers. ', '2024-03-06 21:20:47', 0),
(15, 'Rohit Agarwal', NULL, 5, 20, 'rohitagarwal1910@gmail.com', NULL, 'A very insightful training to hone your social auditing skills. ', '2024-03-08 15:09:13', 1),
(16, 'Deepika Devi', NULL, 5, 20, 'deeparawat12102019@gmail.com', NULL, 'none', '2024-03-09 13:40:21', 0),
(17, 'vaishnavi sharma', NULL, 0, 20, 'vaishnavi.compliance@gmail.com', NULL, 'The training was impeccable and so insightful.', '2024-03-11 11:48:47', 1),
(18, 'Afzal Ahmad ', NULL, 5, 20, 'afzalparveen@gmail.com', NULL, 'good', '2024-04-22 16:00:47', 0),
(19, 'Afzal Ahmad ', NULL, 5, 20, 'afzalparveen@gmail.com', NULL, 'SF Trainings exceeded my expectations! The workshop was uniquely designed, and the back-end management was incredible. ', '2024-04-23 16:11:03', 1),
(20, 'Puneet Sharma', NULL, 5, 20, 'puneeet.83@gmail.com', NULL, 'The content was  well organised and focused on practical situations. This training  was very informative and efficient. I had a great experience.', '2024-04-23 16:26:15', 1),
(21, 'JinYoung Yoon', NULL, 5, 23, 'asdf7058@gmail.com', NULL, 'excellent mock interview', '2024-07-09 10:11:44', 1),
(22, 'Sai Krishna', NULL, 5, 20, 'krishvish2017@gmail.com', NULL, 'Very grateful for the classes and learnings', '2024-07-14 13:10:41', 1),
(23, 'Himanshu Khare', NULL, 5, 20, 'hkhare02@gmail.com', NULL, 'Great Learning & Experience', '2024-07-14 17:06:33', 1),
(24, 'Sudhir Kumar', NULL, 5, 20, 'sudhirsheokand1977@gmail.com', NULL, 'Great Experience', '2024-07-14 17:58:32', 1),
(25, 'ANKUR JAKHAL', NULL, 5, 20, 'ankurjakhal3@gmail.com', NULL, 'good to attend', '2024-07-16 15:58:05', 1),
(26, 'Sai Krishna', NULL, 5, 20, 'krishvish2017@gmail.com', NULL, 'Dedicated Team, Very Helpful in guiding regarding the course.', '2024-07-16 17:23:27', 1),
(27, 'Test ', NULL, 5, 32, 'test001@gmail.com', NULL, 'Very Helpful!', '2024-11-02 17:01:24', 0),
(28, 'Test ', NULL, 5, 32, 'test001@gmail.com', NULL, 'abc', '2024-11-05 14:55:19', 0),
(29, 'jaiprakash singh', NULL, 5, 20, 'jaybhatisingh@gmail.com', NULL, 'test', '2025-02-17 15:53:40', 0),
(30, 'Darshanpreet Kaur', NULL, 5, 23, 'contact.sftrainings@gmail.com', NULL, 'Very Helpful!', '2025-02-17 15:54:16', 0),
(31, 'YASHWANT PAL SINGH KAMBOJ', NULL, 0, 2, 'kambojyashwant@gmail.com', NULL, 'very good interaction with trainer and good experience', '2025-08-15 12:15:37', 1),
(32, 'H S NANJUNDASWAMY', NULL, 0, 2, 'nanju61@gmail.com', NULL, '5', '2025-08-18 10:51:53', 1),
(33, 'YASHWANT PAL SINGH KAMBOJ', NULL, 5, 2, 'kambojyashwant@gmail.com', NULL, 'certificate downloaded', '2025-08-19 11:26:13', 1),
(34, 'H S NANJUNDASWAMY', NULL, 0, 2, 'nanju61@gmail.com', NULL, '5', '2025-08-19 13:33:59', 1),
(35, 'Afzal Ahmad ', NULL, 0, 2, 'afzalparveen@gmail.com', NULL, 'The course is well-structured, and the tutor is exceptional and highly knowledgeable.', '2025-08-21 11:59:31', 1),
(36, 'Hiren Jain', NULL, 5, 57, 'hirenjain04@gmail.com', NULL, 'It was amazing course.', '2025-09-05 23:32:34', 1),
(37, 'Ravindra Hari Kakade ', NULL, 5, 57, 'Kakade.rh@gmail.com', NULL, 'Excellent course', '2025-09-06 14:54:21', 1),
(38, 'Sameer Vinayak Deshpande', NULL, 0, 57, 'deshpandesameer91@gmail.com', NULL, 'Very Good Exam all question covered', '2025-09-06 15:22:24', 1),
(39, 'Sameer Vinayak Deshpande', NULL, 0, 57, 'deshpandesameer91@gmail.com', NULL, 'very good', '2025-09-06 15:29:33', 0),
(40, 'H S NANJUNDASWAMY', NULL, 5, 57, 'nanju61@gmail.com', NULL, 'ISO 14064 GHG LEAD ACCOUNT COURSE WAS EXCELLENT', '2025-09-09 09:32:38', 1),
(41, 'Dr Rajkumar Yeddula ', NULL, 5, 57, 'rksdairy@gmail.com', NULL, 'Very Useful for understanding the course content on climate change and the relevance of this course  for industrialization and responsibility', '2025-09-10 00:14:11', 1),
(42, 'Sadanand Mandalkar', NULL, 0, 57, 'mandalkarsv@gmail.com', NULL, 'Good', '2025-09-10 07:45:03', 0),
(43, 'Sadanand Mandalkar', NULL, 0, 57, 'mandalkarsv@gmail.com', NULL, 'Good', '2025-09-10 07:45:05', 0),
(44, 'Jaywant Pagare', NULL, 5, 57, 'jaywant.eicpl@gmail.com', NULL, 'NICE ', '2025-09-10 18:00:25', 0),
(45, 'Nilesh Magare', NULL, 5, 57, 'anujnilesh@gmail.com', NULL, 'Very Nice', '2025-09-10 18:00:49', 1),
(46, 'H S NANJUNDASWAMY', NULL, 5, 57, 'nanju61@gmail.com', NULL, 'ISO 14064 GHG LEAD ACCOUNTANT COURSE WAS EXCELLENT', '2025-09-13 18:06:26', 1),
(47, 'Dr. Vijay Subhash Yeul – Executive Chemist, Maharashtra State Power Generation Co. Ltd', NULL, 5, 57, 'vijay.yeul@gmail.com', NULL, 'Dr. Vijay Subhash Yeul – Executive Chemist, Maharashtra State Power Generation Co. Ltd', '2025-11-11 12:26:19', 1),
(48, 'Johnson John - Deputy Manager, Shree Digvijay Cement Company (Gujarat)', NULL, 0, 57, 'johnson.john@digvijaycement.com', NULL, 'Very relevant and genuinely engaging—methods and examples made learning easy to apply. Sharing study material a week earlier would help preparation. I’m happy to recommend this course to other professionals.', '2025-11-11 15:14:39', 1),
(49, 'Milan R. Trivedi – Vice President, Shree Digvijay Cement Company Limited', NULL, 0, 57, 'johnson.john@digvijaycement.com', NULL, 'Exceptionally relevant and thoughtfully designed. Interactive delivery and highly competent faculty—plus an outstanding quiz section—made it top-notch. I have no hesitation in recommending it widely.', '2025-11-11 15:14:39', 1),
(50, 'Azilah Ajit – Associate Professor, UMPSA', NULL, 0, 57, 'johnson.john@digvijaycement.com', NULL, 'Highly relevant content delivered in an engaging, supportive style. Providing slides before sessions would elevate the experience further. I’d recommend this to colleagues looking for solid, practical insight', '2025-11-11 15:14:39', 1),
(51, 'Nurul Aini Binti Mohd Azman – Lecturer, Universiti Malaysia Pahang Al-Sultan Abdullah (UMPSA)', NULL, 0, 57, 'johnson.john@digvijaycement.com', NULL, 'Future-ready and well-structured course with a knowledgeable instructor. A slide refresh would make it even stronger. Worth recommending to professionals seeking up-to-date skills', '2025-11-11 15:14:39', 1),
(52, 'Rahul M. Jakhetr – IMS Lead Auditor, DQS-India Certification', NULL, 0, 57, 'johnson.john@digvijaycement.com', NULL, 'Extremely pertinent and delivered with real expertise. The professional, interactive approach kept the learning rigorous and useful. I strongly endorse this training for industry auditors', '2025-11-11 15:14:39', 1),
(53, 'Ravi Pratap Singh – Environment Specialist & Knowledge Management Lead, Afcons Infrastructure Ltd.', NULL, 0, 57, 'johnson.john@digvijaycement.com', NULL, 'Spot-on relevance and neatly structured sessions; the facilitator was approachable and engaging. A Delta+ exercise on wins and improvement areas would add great value. I’ll be recommending it across my network.', '2025-11-11 15:14:39', 1),
(54, 'Rosmawati Naim – Dr., UMPSA', NULL, 0, 57, 'johnson.john@digvijaycement.com', NULL, 'Timely, engaging content with clear explanations—helped demystify GHG topics. Adding more case-based exercises would be excellent. I confidently recommend this course to practitioners.', '2025-11-11 15:14:39', 1),
(55, 'Randhir Sinha – Independent Professional', NULL, 0, 57, 'johnson.john@digvijaycement.com', NULL, 'Comprehensive, practical, and tuned to today’s needs. Country-specific examples and continual updates would make it even more compelling. I strongly recommend it for global participants', '2025-11-11 15:14:39', 1),
(56, 'SARAVANA KUMAR RAMASAMY ', NULL, 5, 57, 'gdoshconsultant@gmail.com', NULL, 'Good program', '2025-11-30 19:53:55', 1);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `trng_assignment_answer_tbl`
--
ALTER TABLE `trng_assignment_answer_tbl`
  ADD PRIMARY KEY (`assignment_answer_id`);

--
-- Indexes for table `trng_candidate_reattempt_tbl`
--
ALTER TABLE `trng_candidate_reattempt_tbl`
  ADD PRIMARY KEY (`candidate_reattempt_id`),
  ADD KEY `course_id` (`course_id`);

--
-- Indexes for table `trng_category_tbl`
--
ALTER TABLE `trng_category_tbl`
  ADD PRIMARY KEY (`category_id`);

--
-- Indexes for table `trng_cc_email_tbl`
--
ALTER TABLE `trng_cc_email_tbl`
  ADD PRIMARY KEY (`cc_email_id`);

--
-- Indexes for table `trng_ci_session`
--
ALTER TABLE `trng_ci_session`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `trng_company_tbl`
--
ALTER TABLE `trng_company_tbl`
  ADD PRIMARY KEY (`company_id`);

--
-- Indexes for table `trng_country`
--
ALTER TABLE `trng_country`
  ADD PRIMARY KEY (`country_id`);

--
-- Indexes for table `trng_course_exam_answer_tbl`
--
ALTER TABLE `trng_course_exam_answer_tbl`
  ADD PRIMARY KEY (`answer_id`),
  ADD KEY `course_id` (`course_id`);

--
-- Indexes for table `trng_course_exam_result_tbl`
--
ALTER TABLE `trng_course_exam_result_tbl`
  ADD PRIMARY KEY (`exam_result_id`);

--
-- Indexes for table `trng_course_tbl`
--
ALTER TABLE `trng_course_tbl`
  ADD PRIMARY KEY (`course_id`);

--
-- Indexes for table `trng_course_training_source_tbl`
--
ALTER TABLE `trng_course_training_source_tbl`
  ADD PRIMARY KEY (`course_training_source_id`);

--
-- Indexes for table `trng_course_training_tbl`
--
ALTER TABLE `trng_course_training_tbl`
  ADD PRIMARY KEY (`course_training_id`),
  ADD KEY `company_id` (`company_id`);

--
-- Indexes for table `trng_currency_tbl`
--
ALTER TABLE `trng_currency_tbl`
  ADD PRIMARY KEY (`currency_id`);

--
-- Indexes for table `trng_currency_tbl_2`
--
ALTER TABLE `trng_currency_tbl_2`
  ADD PRIMARY KEY (`currency_id`);

--
-- Indexes for table `trng_discount_codes_tbl`
--
ALTER TABLE `trng_discount_codes_tbl`
  ADD PRIMARY KEY (`discount_codes_id`);

--
-- Indexes for table `trng_discount_info_tbl`
--
ALTER TABLE `trng_discount_info_tbl`
  ADD PRIMARY KEY (`discount_id`);

--
-- Indexes for table `trng_enroll_candidate_tbl`
--
ALTER TABLE `trng_enroll_candidate_tbl`
  ADD PRIMARY KEY (`enroll_id`);

--
-- Indexes for table `trng_event_tbl`
--
ALTER TABLE `trng_event_tbl`
  ADD PRIMARY KEY (`event_id`);

--
-- Indexes for table `trng_exam_tbl`
--
ALTER TABLE `trng_exam_tbl`
  ADD PRIMARY KEY (`exam_id`);

--
-- Indexes for table `trng_guest_order_tbl`
--
ALTER TABLE `trng_guest_order_tbl`
  ADD PRIMARY KEY (`guest_order_id`);

--
-- Indexes for table `trng_lead_tbl`
--
ALTER TABLE `trng_lead_tbl`
  ADD PRIMARY KEY (`lead_id`);

--
-- Indexes for table `trng_learning_vertical_assignment_tbl`
--
ALTER TABLE `trng_learning_vertical_assignment_tbl`
  ADD PRIMARY KEY (`learning_vertical_assignment_id`);

--
-- Indexes for table `trng_learning_vertical_tbl`
--
ALTER TABLE `trng_learning_vertical_tbl`
  ADD PRIMARY KEY (`vertical_id`);

--
-- Indexes for table `trng_mail_template`
--
ALTER TABLE `trng_mail_template`
  ADD PRIMARY KEY (`template_id`);

--
-- Indexes for table `trng_order_info_tbl`
--
ALTER TABLE `trng_order_info_tbl`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `trng_pages`
--
ALTER TABLE `trng_pages`
  ADD PRIMARY KEY (`page_id`);

--
-- Indexes for table `trng_question_tbl`
--
ALTER TABLE `trng_question_tbl`
  ADD PRIMARY KEY (`question_id`);

--
-- Indexes for table `trng_region`
--
ALTER TABLE `trng_region`
  ADD PRIMARY KEY (`region_id`);

--
-- Indexes for table `trng_role`
--
ALTER TABLE `trng_role`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `trng_send_mail_to_client_tbl`
--
ALTER TABLE `trng_send_mail_to_client_tbl`
  ADD PRIMARY KEY (`send_mail`);

--
-- Indexes for table `trng_subscription_tbl`
--
ALTER TABLE `trng_subscription_tbl`
  ADD PRIMARY KEY (`subscription_id`);

--
-- Indexes for table `trng_testjson`
--
ALTER TABLE `trng_testjson`
  ADD PRIMARY KEY (`jsonID`);

--
-- Indexes for table `trng_tmp_payment_info_tbl`
--
ALTER TABLE `trng_tmp_payment_info_tbl`
  ADD PRIMARY KEY (`tmp_payment_id`);

--
-- Indexes for table `trng_training_calender`
--
ALTER TABLE `trng_training_calender`
  ADD PRIMARY KEY (`training_calender_id`);

--
-- Indexes for table `trng_training_chapter_tbl`
--
ALTER TABLE `trng_training_chapter_tbl`
  ADD PRIMARY KEY (`training_chapter_id`),
  ADD KEY `course_id` (`course_id`);

--
-- Indexes for table `trng_training_material_tbl`
--
ALTER TABLE `trng_training_material_tbl`
  ADD PRIMARY KEY (`training_material_id`);

--
-- Indexes for table `trng_training_technology_tbl`
--
ALTER TABLE `trng_training_technology_tbl`
  ADD PRIMARY KEY (`training_technology_id`);

--
-- Indexes for table `trng_tutor_course_tbl`
--
ALTER TABLE `trng_tutor_course_tbl`
  ADD PRIMARY KEY (`tutor_course_id`);

--
-- Indexes for table `trng_tutor_tbl`
--
ALTER TABLE `trng_tutor_tbl`
  ADD PRIMARY KEY (`tutor_id`);

--
-- Indexes for table `trng_users`
--
ALTER TABLE `trng_users`
  ADD PRIMARY KEY (`id`),
  ADD KEY `company_id` (`company_id`);

--
-- Indexes for table `trng_user_applied_coupon_tbl`
--
ALTER TABLE `trng_user_applied_coupon_tbl`
  ADD PRIMARY KEY (`user_applied_coupon_id`);

--
-- Indexes for table `trng_user_apply_discount_tbl`
--
ALTER TABLE `trng_user_apply_discount_tbl`
  ADD PRIMARY KEY (`apply_discount_id`);

--
-- Indexes for table `trng_user_review_rating_tbl`
--
ALTER TABLE `trng_user_review_rating_tbl`
  ADD PRIMARY KEY (`rating_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `trng_assignment_answer_tbl`
--
ALTER TABLE `trng_assignment_answer_tbl`
  MODIFY `assignment_answer_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `trng_candidate_reattempt_tbl`
--
ALTER TABLE `trng_candidate_reattempt_tbl`
  MODIFY `candidate_reattempt_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT for table `trng_category_tbl`
--
ALTER TABLE `trng_category_tbl`
  MODIFY `category_id` int(11) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `trng_cc_email_tbl`
--
ALTER TABLE `trng_cc_email_tbl`
  MODIFY `cc_email_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `trng_ci_session`
--
ALTER TABLE `trng_ci_session`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `trng_company_tbl`
--
ALTER TABLE `trng_company_tbl`
  MODIFY `company_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `trng_country`
--
ALTER TABLE `trng_country`
  MODIFY `country_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=242;

--
-- AUTO_INCREMENT for table `trng_course_exam_answer_tbl`
--
ALTER TABLE `trng_course_exam_answer_tbl`
  MODIFY `answer_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=56120;

--
-- AUTO_INCREMENT for table `trng_course_exam_result_tbl`
--
ALTER TABLE `trng_course_exam_result_tbl`
  MODIFY `exam_result_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5427;

--
-- AUTO_INCREMENT for table `trng_course_tbl`
--
ALTER TABLE `trng_course_tbl`
  MODIFY `course_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=65;

--
-- AUTO_INCREMENT for table `trng_course_training_source_tbl`
--
ALTER TABLE `trng_course_training_source_tbl`
  MODIFY `course_training_source_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2323;

--
-- AUTO_INCREMENT for table `trng_course_training_tbl`
--
ALTER TABLE `trng_course_training_tbl`
  MODIFY `course_training_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=109;

--
-- AUTO_INCREMENT for table `trng_currency_tbl`
--
ALTER TABLE `trng_currency_tbl`
  MODIFY `currency_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=133;

--
-- AUTO_INCREMENT for table `trng_currency_tbl_2`
--
ALTER TABLE `trng_currency_tbl_2`
  MODIFY `currency_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=114;

--
-- AUTO_INCREMENT for table `trng_discount_codes_tbl`
--
ALTER TABLE `trng_discount_codes_tbl`
  MODIFY `discount_codes_id` int(5) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT for table `trng_discount_info_tbl`
--
ALTER TABLE `trng_discount_info_tbl`
  MODIFY `discount_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=57;

--
-- AUTO_INCREMENT for table `trng_enroll_candidate_tbl`
--
ALTER TABLE `trng_enroll_candidate_tbl`
  MODIFY `enroll_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=569;

--
-- AUTO_INCREMENT for table `trng_event_tbl`
--
ALTER TABLE `trng_event_tbl`
  MODIFY `event_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `trng_exam_tbl`
--
ALTER TABLE `trng_exam_tbl`
  MODIFY `exam_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `trng_guest_order_tbl`
--
ALTER TABLE `trng_guest_order_tbl`
  MODIFY `guest_order_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=70;

--
-- AUTO_INCREMENT for table `trng_lead_tbl`
--
ALTER TABLE `trng_lead_tbl`
  MODIFY `lead_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=43;

--
-- AUTO_INCREMENT for table `trng_learning_vertical_assignment_tbl`
--
ALTER TABLE `trng_learning_vertical_assignment_tbl`
  MODIFY `learning_vertical_assignment_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `trng_learning_vertical_tbl`
--
ALTER TABLE `trng_learning_vertical_tbl`
  MODIFY `vertical_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `trng_mail_template`
--
ALTER TABLE `trng_mail_template`
  MODIFY `template_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;

--
-- AUTO_INCREMENT for table `trng_order_info_tbl`
--
ALTER TABLE `trng_order_info_tbl`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=358;

--
-- AUTO_INCREMENT for table `trng_pages`
--
ALTER TABLE `trng_pages`
  MODIFY `page_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `trng_question_tbl`
--
ALTER TABLE `trng_question_tbl`
  MODIFY `question_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18982;

--
-- AUTO_INCREMENT for table `trng_region`
--
ALTER TABLE `trng_region`
  MODIFY `region_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `trng_role`
--
ALTER TABLE `trng_role`
  MODIFY `id` int(11) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `trng_send_mail_to_client_tbl`
--
ALTER TABLE `trng_send_mail_to_client_tbl`
  MODIFY `send_mail` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT for table `trng_subscription_tbl`
--
ALTER TABLE `trng_subscription_tbl`
  MODIFY `subscription_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=69;

--
-- AUTO_INCREMENT for table `trng_testjson`
--
ALTER TABLE `trng_testjson`
  MODIFY `jsonID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;

--
-- AUTO_INCREMENT for table `trng_tmp_payment_info_tbl`
--
ALTER TABLE `trng_tmp_payment_info_tbl`
  MODIFY `tmp_payment_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=35;

--
-- AUTO_INCREMENT for table `trng_training_calender`
--
ALTER TABLE `trng_training_calender`
  MODIFY `training_calender_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `trng_training_chapter_tbl`
--
ALTER TABLE `trng_training_chapter_tbl`
  MODIFY `training_chapter_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=297;

--
-- AUTO_INCREMENT for table `trng_training_material_tbl`
--
ALTER TABLE `trng_training_material_tbl`
  MODIFY `training_material_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=22;

--
-- AUTO_INCREMENT for table `trng_training_technology_tbl`
--
ALTER TABLE `trng_training_technology_tbl`
  MODIFY `training_technology_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `trng_tutor_course_tbl`
--
ALTER TABLE `trng_tutor_course_tbl`
  MODIFY `tutor_course_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `trng_tutor_tbl`
--
ALTER TABLE `trng_tutor_tbl`
  MODIFY `tutor_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `trng_users`
--
ALTER TABLE `trng_users`
  MODIFY `id` int(11) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=863;

--
-- AUTO_INCREMENT for table `trng_user_applied_coupon_tbl`
--
ALTER TABLE `trng_user_applied_coupon_tbl`
  MODIFY `user_applied_coupon_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=77;

--
-- AUTO_INCREMENT for table `trng_user_apply_discount_tbl`
--
ALTER TABLE `trng_user_apply_discount_tbl`
  MODIFY `apply_discount_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=221;

--
-- AUTO_INCREMENT for table `trng_user_review_rating_tbl`
--
ALTER TABLE `trng_user_review_rating_tbl`
  MODIFY `rating_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=57;

--
-- Constraints for dumped tables
--
