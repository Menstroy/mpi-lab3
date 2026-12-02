import unittest

from duration import seconds


class DurationTests(unittest.TestCase):
    def test_zero(self):
        self.assertEqual(seconds("00:00:00"), 0)

    def test_mixed_units(self):
        self.assertEqual(seconds("01:02:03"), 3723)

    def test_more_than_one_day(self):
        self.assertEqual(seconds("25:00:00"), 90000)

    def test_invalid_minutes(self):
        with self.assertRaises(ValueError):
            seconds("01:60:00")

    def test_invalid_seconds(self):
        with self.assertRaises(ValueError):
            seconds("01:00:60")

    def test_missing_field(self):
        with self.assertRaises(ValueError):
            seconds("01:02")
