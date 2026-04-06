-- Add the 19 users (Carlsberg, ITC, test franchise) that are NOT in trng_users (1).sql
-- Run after main import. Total will be 562 + 19 = 581.
-- Default password hash (e.g. 123456): 7c4a8d09ca3762af61e59520943dc26494f8941b

SET foreign_key_checks = 0;

INSERT INTO `trng_users` (`id`, `candidate_name`, `candidate_type`, `company_referrer_code`, `company_id`, `asso_company`, `mobile`, `email`, `biography`, `password`, `role_id`, `date_of_birth`, `industry`, `designation`, `experience`, `date_added`, `country`, `is_logged`, `is_logged_datetime`, `status`, `user_referrer_code`, `user_referrer_id`, `image`) VALUES
(880, 'Dipika Diptishikha Sahu', 'CANDIDATE', NULL, NULL, NULL, '7538996040', 'dipika.sahu@carlsberg.asia', NULL, '7c4a8d09ca3762af61e59520943dc26494f8941b', 2, '1993-01-06', NULL, NULL, NULL, CURDATE(), NULL, 0, NULL, 0, NULL, NULL, NULL),
(881, 'Shaik Abdul Rajeek', 'CANDIDATE', NULL, NULL, NULL, '8520965176', 'abdul.rajeek@carlsberg.asia', NULL, '7c4a8d09ca3762af61e59520943dc26494f8941b', 2, '1993-09-23', NULL, NULL, NULL, CURDATE(), NULL, 0, NULL, 0, NULL, NULL, NULL),
(882, 'P Jyothiswarupa', 'CANDIDATE', NULL, NULL, NULL, '8332053183', 'Jyothiswarupa.pedakamsetti@carlsberg.asia', NULL, '7c4a8d09ca3762af61e59520943dc26494f8941b', 2, NULL, NULL, NULL, NULL, CURDATE(), NULL, 0, NULL, 0, NULL, NULL, NULL),
(883, 'Akash Chandra', 'CANDIDATE', NULL, NULL, NULL, '09997605417', 'Akash.chandra@carlsberg.asia', NULL, '7c4a8d09ca3762af61e59520943dc26494f8941b', 2, '1998-08-16', NULL, NULL, NULL, CURDATE(), NULL, 0, NULL, 0, NULL, NULL, NULL),
(884, 'Mayur Santaram Harde', 'CANDIDATE', NULL, NULL, NULL, '9158775588', 'mayur.s.harde@carlsberg.asia', NULL, '7c4a8d09ca3762af61e59520943dc26494f8941b', 2, '1982-08-17', NULL, NULL, NULL, CURDATE(), NULL, 0, NULL, 0, NULL, NULL, NULL),
(885, 'Somendra Singh Sikarwar', 'CANDIDATE', NULL, NULL, NULL, '9549334999', 'somendra.singh.sikarwar@carlsberg.asia', NULL, '7c4a8d09ca3762af61e59520943dc26494f8941b', 2, '1977-12-31', NULL, NULL, NULL, CURDATE(), NULL, 0, NULL, 0, NULL, NULL, NULL),
(886, 'PAMULAPARTHI NARAHARI', 'CANDIDATE', NULL, NULL, NULL, '9989470435', 'narahari.p@carlsberg.asia', NULL, '7c4a8d09ca3762af61e59520943dc26494f8941b', 2, '1986-10-22', NULL, NULL, NULL, CURDATE(), NULL, 0, NULL, 0, NULL, NULL, NULL),
(887, 'Amlapure Vishvakar Sudhakar', 'CANDIDATE', NULL, NULL, NULL, '7720887847', 'abhiamlapure12@gmail.com', NULL, '7c4a8d09ca3762af61e59520943dc26494f8941b', 2, '1977-06-28', NULL, NULL, NULL, CURDATE(), NULL, 0, NULL, 0, NULL, NULL, NULL),
(888, 'Shadik Hushain', 'CANDIDATE', NULL, NULL, NULL, '+966511380962', 'Shadikhushain718@gmail.com', NULL, '7c4a8d09ca3762af61e59520943dc26494f8941b', 2, '2000-12-25', NULL, NULL, NULL, CURDATE(), NULL, 0, NULL, 0, NULL, NULL, NULL),
(889, 'Nagaraj Shinde', 'CANDIDATE', NULL, NULL, NULL, '9227399041', 'nagarajshinde@hotmail.com', NULL, '7c4a8d09ca3762af61e59520943dc26494f8941b', 2, '1977-06-01', NULL, NULL, NULL, CURDATE(), NULL, 0, NULL, 0, NULL, NULL, NULL),
(890, 'Bhawna', 'CANDIDATE', NULL, NULL, NULL, '7367837873', 'b.vig@itcindia.org', NULL, '7c4a8d09ca3762af61e59520943dc26494f8941b', 2, NULL, NULL, NULL, NULL, CURDATE(), NULL, 0, NULL, 0, NULL, NULL, NULL),
(891, 'Naveen Chopra', 'CANDIDATE', NULL, NULL, NULL, '3456543234', 'n.chopra@itcindia.org', NULL, '7c4a8d09ca3762af61e59520943dc26494f8941b', 2, '2000-02-01', NULL, NULL, NULL, CURDATE(), NULL, 0, NULL, 0, NULL, NULL, NULL),
(892, 'Dharminder Chauhan', 'CANDIDATE', NULL, NULL, NULL, '7673776278', 'tm@itcindia.org', NULL, '7c4a8d09ca3762af61e59520943dc26494f8941b', 2, '2002-02-28', NULL, NULL, NULL, CURDATE(), NULL, 0, NULL, 0, NULL, NULL, NULL),
(893, 'Girkirat', 'CANDIDATE', NULL, NULL, NULL, '8673636737', 'Projects@itcindia.org', NULL, '7c4a8d09ca3762af61e59520943dc26494f8941b', 2, '2000-12-12', NULL, NULL, NULL, CURDATE(), NULL, 0, NULL, 0, NULL, NULL, NULL),
(894, 'Sahil', 'CANDIDATE', NULL, NULL, NULL, '7456384368', 'elec@itcindia.org', NULL, '7c4a8d09ca3762af61e59520943dc26494f8941b', 2, NULL, NULL, NULL, NULL, CURDATE(), NULL, 0, NULL, 0, NULL, NULL, NULL),
(895, 'Birender', 'CANDIDATE', NULL, NULL, NULL, '7463736286', 'Itdivtest@itcindia.org', NULL, '7c4a8d09ca3762af61e59520943dc26494f8941b', 2, NULL, NULL, NULL, NULL, CURDATE(), NULL, 0, NULL, 0, NULL, NULL, NULL),
(896, 'test1111', 'Franchise', NULL, NULL, NULL, '99106224878', 'test_franchise@gmail.com', NULL, '7c4a8d09ca3762af61e59520943dc26494f8941b', 2, '2026-02-05', NULL, NULL, NULL, CURDATE(), NULL, 0, NULL, 0, NULL, NULL, NULL),
(897, 'test123', 'Franchise', NULL, NULL, NULL, '99106224878', 'testfranchise@gmail.com', NULL, '7c4a8d09ca3762af61e59520943dc26494f8941b', 2, '2026-02-06', NULL, NULL, NULL, CURDATE(), NULL, 0, NULL, 0, NULL, NULL, NULL);

SET foreign_key_checks = 1;
