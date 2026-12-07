window.DEMO_DATA = {
  "version": "PhysAttrib v3 Ultra",
  "render_source": "sim_ultra",
  "evaluated_sequences": 4,
  "summary_methods": {
    "Rodrigues2025_2DBoxNearest": {
      "recall": 1.0,
      "accepted_recall": 1.0,
      "glint_fpr": 0.3025210084033613,
      "glint_fpr_before_abstention": 0.3025210084033613,
      "part_accuracy": 0.3333333333333333,
      "part_accuracy_given_detected": 0.3333333333333333,
      "occluded_accuracy": 0.0,
      "mean_inference_ms": 270.1583000016399,
      "counts": {
        "true": 3,
        "glint": 119,
        "occluded": 1,
        "accepted": 11266,
        "abstained": 0,
        "true_detected": 3,
        "glint_false_positive": 36,
        "correct_part": 1,
        "correct_occluded": 0,
        "true_detected_before_abstention": 3,
        "glint_false_positive_before_abstention": 36,
        "unmatched_alarms": 11227
      }
    },
    "SingleFrameDirectOverlay": {
      "recall": 1.0,
      "accepted_recall": 1.0,
      "glint_fpr": 0.23529411764705882,
      "glint_fpr_before_abstention": 0.3025210084033613,
      "part_accuracy": 0.3333333333333333,
      "part_accuracy_given_detected": 0.3333333333333333,
      "occluded_accuracy": 0.0,
      "mean_inference_ms": 246.06622499413788,
      "counts": {
        "true": 3,
        "glint": 119,
        "occluded": 1,
        "accepted": 1997,
        "abstained": 9269,
        "true_detected": 3,
        "glint_false_positive": 28,
        "correct_part": 1,
        "correct_occluded": 0,
        "true_detected_before_abstention": 3,
        "glint_false_positive_before_abstention": 36,
        "unmatched_alarms": 1966
      }
    },
    "OtsuMultiFrameAvg": {
      "recall": 0.0,
      "accepted_recall": 0.0,
      "glint_fpr": 0.31932773109243695,
      "glint_fpr_before_abstention": 0.44537815126050423,
      "part_accuracy": 0.0,
      "part_accuracy_given_detected": null,
      "occluded_accuracy": 0.0,
      "mean_inference_ms": 378.4585250032251,
      "counts": {
        "true": 3,
        "glint": 119,
        "occluded": 1,
        "accepted": 2976,
        "abstained": 7881,
        "true_detected": 0,
        "glint_false_positive": 38,
        "correct_part": 0,
        "correct_occluded": 0,
        "true_detected_before_abstention": 0,
        "glint_false_positive_before_abstention": 53,
        "unmatched_alarms": 2938
      }
    },
    "PhysAttrib": {
      "recall": 1.0,
      "accepted_recall": 1.0,
      "glint_fpr": 0.0,
      "glint_fpr_before_abstention": 0.008403361344537815,
      "part_accuracy": 1.0,
      "part_accuracy_given_detected": 1.0,
      "occluded_accuracy": 1.0,
      "mean_inference_ms": 1711.1123749928083,
      "counts": {
        "true": 3,
        "glint": 119,
        "occluded": 1,
        "accepted": 10,
        "abstained": 17,
        "true_detected": 3,
        "glint_false_positive": 0,
        "correct_part": 3,
        "correct_occluded": 1,
        "true_detected_before_abstention": 3,
        "glint_false_positive_before_abstention": 1,
        "unmatched_alarms": 7
      }
    }
  },
  "ultra_28": {
    "n_sequences": 28,
    "daylight_glint_fpr": {
      "Rodrigues2025_2DBoxNearest": 0.21136363636363636,
      "SingleFrameDirectOverlay": 0.1625,
      "OtsuMultiFrameAvg": 0.41363636363636364,
      "PhysAttrib": 0.00909090909090909
    },
    "unmatched_reduction": 0.9997918888686559,
    "aggregate": {
      "Rodrigues2025_2DBoxNearest": {
        "recall": 1.0,
        "accepted_recall": 1.0,
        "glint_fpr": 0.21136363636363636,
        "glint_fpr_before_abstention": 0.21136363636363636,
        "part_accuracy": 0.38095238095238093,
        "part_accuracy_given_detected": 0.38095238095238093,
        "occluded_accuracy": 0.0,
        "mean_inference_ms": 255.22376071395618,
        "counts": {
          "true": 21,
          "glint": 880,
          "occluded": 7,
          "accepted": 115530,
          "abstained": 0,
          "true_detected": 21,
          "glint_false_positive": 186,
          "correct_part": 8,
          "correct_occluded": 0,
          "true_detected_before_abstention": 21,
          "glint_false_positive_before_abstention": 186,
          "unmatched_alarms": 115323
        }
      },
      "SingleFrameDirectOverlay": {
        "recall": 1.0,
        "accepted_recall": 0.9047619047619048,
        "glint_fpr": 0.1625,
        "glint_fpr_before_abstention": 0.21136363636363636,
        "part_accuracy": 0.5714285714285714,
        "part_accuracy_given_detected": 0.631578947368421,
        "occluded_accuracy": 0.0,
        "mean_inference_ms": 240.39191428476312,
        "counts": {
          "true": 21,
          "glint": 880,
          "occluded": 7,
          "accepted": 30562,
          "abstained": 84968,
          "true_detected": 19,
          "glint_false_positive": 143,
          "correct_part": 12,
          "correct_occluded": 0,
          "true_detected_before_abstention": 21,
          "glint_false_positive_before_abstention": 186,
          "unmatched_alarms": 30400
        }
      },
      "OtsuMultiFrameAvg": {
        "recall": 0.09523809523809523,
        "accepted_recall": 0.09523809523809523,
        "glint_fpr": 0.41363636363636364,
        "glint_fpr_before_abstention": 0.6034090909090909,
        "part_accuracy": 0.0,
        "part_accuracy_given_detected": 0.0,
        "occluded_accuracy": 0.0,
        "mean_inference_ms": 351.5943214271309,
        "counts": {
          "true": 21,
          "glint": 880,
          "occluded": 7,
          "accepted": 32431,
          "abstained": 69336,
          "true_detected": 2,
          "glint_false_positive": 364,
          "correct_part": 0,
          "correct_occluded": 0,
          "true_detected_before_abstention": 2,
          "glint_false_positive_before_abstention": 531,
          "unmatched_alarms": 32065
        }
      },
      "PhysAttrib": {
        "recall": 0.8571428571428571,
        "accepted_recall": 0.8095238095238095,
        "glint_fpr": 0.00909090909090909,
        "glint_fpr_before_abstention": 0.02727272727272727,
        "part_accuracy": 0.8095238095238095,
        "part_accuracy_given_detected": 1.0,
        "occluded_accuracy": 0.42857142857142855,
        "mean_inference_ms": 1450.9297642845402,
        "counts": {
          "true": 21,
          "glint": 880,
          "occluded": 7,
          "accepted": 49,
          "abstained": 142,
          "true_detected": 17,
          "glint_false_positive": 8,
          "correct_part": 17,
          "correct_occluded": 3,
          "true_detected_before_abstention": 18,
          "glint_false_positive_before_abstention": 24,
          "unmatched_alarms": 24
        }
      }
    }
  },
  "conformal": {
    "references": 21,
    "matched": 21,
    "covered": 20,
    "accepted": 15,
    "discharge_references": 21,
    "alarm_recall": 0.6666666666666666,
    "event_coverage_including_misses": 0.9523809523809523,
    "coverage_on_matched_events": 0.9523809523809523,
    "sequence_simultaneous_coverage": 0.9523809523809523,
    "rejection_rate": 0.24322289156626506,
    "matched_rejection_rate": 0.2857142857142857,
    "conditional_accuracy": 0.9333333333333333,
    "strata": {
      "clear": {
        "references": 15,
        "matched": 15,
        "covered": 14,
        "accepted": 15,
        "discharge_references": 15,
        "alarm_recall": 0.9333333333333333,
        "event_coverage_including_misses": 0.9333333333333333,
        "coverage_on_matched_events": 0.9333333333333333,
        "sequence_simultaneous_coverage": 0.9333333333333333,
        "rejection_rate": 0.05722326454033771,
        "matched_rejection_rate": 0.0,
        "conditional_accuracy": 0.9333333333333333
      },
      "occluded_risk": {
        "references": 6,
        "matched": 6,
        "covered": 6,
        "accepted": 0,
        "discharge_references": 6,
        "alarm_recall": 0.0,
        "event_coverage_including_misses": 1.0,
        "coverage_on_matched_events": 1.0,
        "sequence_simultaneous_coverage": 1.0,
        "rejection_rate": 1.0,
        "matched_rejection_rate": 1.0,
        "conditional_accuracy": null
      }
    },
    "ungrouped_missed_references": 0,
    "mode": "mondrian",
    "alpha": 0.1,
    "n_cal_sequences": 24,
    "n_test_sequences": 28,
    "cal_strata": {
      "clear": {
        "n": 17,
        "quantile": 0.4771375139943985
      },
      "occluded_risk": {
        "n": 7,
        "quantile": 1.0
      }
    },
    "pooled_reference": {
      "n": 24,
      "quantile": 0.971107348346544
    },
    "aggregate": {
      "Rodrigues2025_2DBoxNearest": {
        "recall": 1.0,
        "accepted_recall": 1.0,
        "glint_fpr": 0.21136363636363636,
        "glint_fpr_before_abstention": 0.21136363636363636,
        "part_accuracy": 0.38095238095238093,
        "part_accuracy_given_detected": 0.38095238095238093,
        "occluded_accuracy": 0.0,
        "mean_inference_ms": 268.99035714086494,
        "counts": {
          "true": 21,
          "glint": 880,
          "occluded": 7,
          "accepted": 115530,
          "abstained": 0,
          "true_detected": 21,
          "glint_false_positive": 186,
          "correct_part": 8,
          "correct_occluded": 0,
          "true_detected_before_abstention": 21,
          "glint_false_positive_before_abstention": 186,
          "unmatched_alarms": 115323
        }
      },
      "SingleFrameDirectOverlay": {
        "recall": 1.0,
        "accepted_recall": 0.9047619047619048,
        "glint_fpr": 0.1625,
        "glint_fpr_before_abstention": 0.21136363636363636,
        "part_accuracy": 0.5714285714285714,
        "part_accuracy_given_detected": 0.631578947368421,
        "occluded_accuracy": 0.0,
        "mean_inference_ms": 262.3632607127157,
        "counts": {
          "true": 21,
          "glint": 880,
          "occluded": 7,
          "accepted": 30562,
          "abstained": 84968,
          "true_detected": 19,
          "glint_false_positive": 143,
          "correct_part": 12,
          "correct_occluded": 0,
          "true_detected_before_abstention": 21,
          "glint_false_positive_before_abstention": 186,
          "unmatched_alarms": 30400
        }
      },
      "OtsuMultiFrameAvg": {
        "recall": 0.09523809523809523,
        "accepted_recall": 0.09523809523809523,
        "glint_fpr": 0.41363636363636364,
        "glint_fpr_before_abstention": 0.6034090909090909,
        "part_accuracy": 0.0,
        "part_accuracy_given_detected": 0.0,
        "occluded_accuracy": 0.0,
        "mean_inference_ms": 393.045389283673,
        "counts": {
          "true": 21,
          "glint": 880,
          "occluded": 7,
          "accepted": 32431,
          "abstained": 69336,
          "true_detected": 2,
          "glint_false_positive": 364,
          "correct_part": 0,
          "correct_occluded": 0,
          "true_detected_before_abstention": 2,
          "glint_false_positive_before_abstention": 531,
          "unmatched_alarms": 32065
        }
      },
      "PhysAttrib": {
        "recall": 0.8571428571428571,
        "accepted_recall": 0.6666666666666666,
        "glint_fpr": 0.00909090909090909,
        "glint_fpr_before_abstention": 0.02727272727272727,
        "part_accuracy": 0.6666666666666666,
        "part_accuracy_given_detected": 1.0,
        "occluded_accuracy": 0.0,
        "mean_inference_ms": 1632.0489535703798,
        "counts": {
          "true": 21,
          "glint": 880,
          "occluded": 7,
          "accepted": 39,
          "abstained": 323,
          "true_detected": 14,
          "glint_false_positive": 8,
          "correct_part": 14,
          "correct_occluded": 0,
          "true_detected_before_abstention": 18,
          "glint_false_positive_before_abstention": 24,
          "unmatched_alarms": 17
        }
      }
    },
    "daylight_glint_fpr": 0.00909090909090909
  },
  "discharge_modes_summary": {
    "n_sequences": 36,
    "mode_accuracy": 0.9166666666666666,
    "trend_accuracy": 0.9166666666666666,
    "flashover_recall": 1.0,
    "per_class": {
      "solar_glint": {
        "support": 7,
        "predicted": 10,
        "correct": 7,
        "precision": 0.7,
        "recall": 1.0
      },
      "corona": {
        "support": 22,
        "predicted": 19,
        "correct": 19,
        "precision": 1.0,
        "recall": 0.8636363636363636
      },
      "surface_arc": {
        "support": 4,
        "predicted": 4,
        "correct": 4,
        "precision": 1.0,
        "recall": 1.0
      },
      "flashover_risk": {
        "support": 3,
        "predicted": 3,
        "correct": 3,
        "precision": 1.0,
        "recall": 1.0
      }
    },
    "confusion": {
      "solar_glint": {
        "solar_glint": 7,
        "corona": 0,
        "surface_arc": 0,
        "flashover_risk": 0
      },
      "corona": {
        "solar_glint": 3,
        "corona": 19,
        "surface_arc": 0,
        "flashover_risk": 0
      },
      "surface_arc": {
        "solar_glint": 0,
        "corona": 0,
        "surface_arc": 4,
        "flashover_risk": 0
      },
      "flashover_risk": {
        "solar_glint": 0,
        "corona": 0,
        "surface_arc": 0,
        "flashover_risk": 3
      }
    }
  },
  "sim2real": {
    "geometry": {
      "uvinsdet": {
        "images": 584,
        "objects": 1376,
        "objects_per_image_mean": 2.356164383561644,
        "objects_per_image_median": 2.0,
        "objects_per_image_p90": 5.0,
        "objects_per_megapixel": 2.55660197869102,
        "images_with_two_or_more_parts": 317,
        "images_with_overlap": 85,
        "images_with_overlap_fraction_among_multi_part": 0.26813880126182965,
        "images_with_polygon_touch": 51,
        "images_with_polygon_proximity_15px": 92,
        "images_with_polygon_touch_fraction_among_multi_part": 0.1608832807570978,
        "images_with_polygon_proximity_15px_fraction_among_multi_part": 0.2902208201892745,
        "box_pairs": 2385,
        "overlapping_pairs": 228,
        "overlapping_pair_fraction": 0.09559748427672957,
        "iou_ge_0_10_pairs": 103
      },
      "substation_15_seg": {
        "images": 1659,
        "objects": 50507,
        "objects_per_image_mean": 30.444243520192888,
        "objects_per_image_median": 22.0,
        "objects_per_image_p90": 70.0,
        "objects_per_megapixel": 8.024069211974947,
        "images_with_two_or_more_parts": 1562,
        "images_with_overlap": 1364,
        "images_with_overlap_fraction_among_multi_part": 0.8732394366197183,
        "images_with_polygon_touch": 1258,
        "images_with_polygon_proximity_15px": 1344,
        "images_with_polygon_touch_fraction_among_multi_part": 0.8053777208706786,
        "images_with_polygon_proximity_15px_fraction_among_multi_part": 0.8604353393085787,
        "box_pairs": 1471537,
        "overlapping_pairs": 23844,
        "overlapping_pair_fraction": 0.016203466171764623,
        "iou_ge_0_10_pairs": 12195
      },
      "power_equip_hf": {
        "images": 667,
        "objects": 6268,
        "objects_per_image_mean": 9.397301349325337,
        "objects_per_image_median": 9.0,
        "objects_per_image_p90": 17.0,
        "objects_per_megapixel": 32.775186067680444,
        "images_with_two_or_more_parts": 633,
        "images_with_overlap": 607,
        "images_with_overlap_fraction_among_multi_part": 0.9589257503949447,
        "images_with_polygon_touch": 520,
        "images_with_polygon_proximity_15px": 605,
        "images_with_polygon_touch_fraction_among_multi_part": 0.8214849921011058,
        "images_with_polygon_proximity_15px_fraction_among_multi_part": 0.9557661927330173,
        "box_pairs": 36622,
        "overlapping_pairs": 7660,
        "overlapping_pair_fraction": 0.20916389055758833,
        "iou_ge_0_10_pairs": 2217
      }
    },
    "aggregate_all": {
      "Rodrigues2025_2DBoxNearest": {
        "recall": 0.3333333333333333,
        "accepted_recall": 0.3333333333333333,
        "glint_fpr": 1.0,
        "glint_fpr_before_abstention": 1.0,
        "part_accuracy": 0.3333333333333333,
        "part_accuracy_given_detected": 1.0,
        "occluded_accuracy": null,
        "mean_inference_ms": 13.51271333405748,
        "counts": {
          "true": 30,
          "glint": 15,
          "occluded": 0,
          "accepted": 25,
          "abstained": 0,
          "true_detected": 10,
          "glint_false_positive": 15,
          "correct_part": 10,
          "correct_occluded": 0,
          "true_detected_before_abstention": 10,
          "glint_false_positive_before_abstention": 15,
          "unmatched_alarms": 0
        }
      },
      "SingleFrameDirectOverlay": {
        "recall": 0.3333333333333333,
        "accepted_recall": 0.3,
        "glint_fpr": 0.9333333333333333,
        "glint_fpr_before_abstention": 1.0,
        "part_accuracy": 0.3,
        "part_accuracy_given_detected": 1.0,
        "occluded_accuracy": null,
        "mean_inference_ms": 6.315926668078949,
        "counts": {
          "true": 30,
          "glint": 15,
          "occluded": 0,
          "accepted": 23,
          "abstained": 2,
          "true_detected": 9,
          "glint_false_positive": 14,
          "correct_part": 9,
          "correct_occluded": 0,
          "true_detected_before_abstention": 10,
          "glint_false_positive_before_abstention": 15,
          "unmatched_alarms": 0
        }
      },
      "PhysAttrib": {
        "recall": 1.0,
        "accepted_recall": 1.0,
        "glint_fpr": 0.0,
        "glint_fpr_before_abstention": 0.6666666666666666,
        "part_accuracy": 1.0,
        "part_accuracy_given_detected": 1.0,
        "occluded_accuracy": null,
        "mean_inference_ms": 803.8060566652954,
        "counts": {
          "true": 30,
          "glint": 15,
          "occluded": 0,
          "accepted": 54,
          "abstained": 478,
          "true_detected": 30,
          "glint_false_positive": 0,
          "correct_part": 30,
          "correct_occluded": 0,
          "true_detected_before_abstention": 30,
          "glint_false_positive_before_abstention": 10,
          "unmatched_alarms": 24
        }
      }
    },
    "n_sequences": 30
  },
  "cross_station": {
    "stations": {
      "studio_a_220kv": {
        "status": "evaluated",
        "expected_sequences": 36,
        "evaluated_sequences": 36,
        "aggregate": {
          "Rodrigues2025_2DBoxNearest": {
            "recall": 1.0,
            "accepted_recall": 1.0,
            "glint_fpr": 0.19174311926605506,
            "glint_fpr_before_abstention": 0.19174311926605506,
            "part_accuracy": 0.5517241379310345,
            "part_accuracy_given_detected": 0.5517241379310345,
            "occluded_accuracy": 0.0,
            "mean_inference_ms": 378.51720555555505,
            "counts": {
              "true": 29,
              "glint": 1090,
              "occluded": 7,
              "accepted": 117340,
              "abstained": 0,
              "true_detected": 29,
              "glint_false_positive": 209,
              "correct_part": 16,
              "correct_occluded": 0,
              "true_detected_before_abstention": 29,
              "glint_false_positive_before_abstention": 209,
              "unmatched_alarms": 117102
            }
          },
          "PhysAttrib": {
            "recall": 0.7931034482758621,
            "accepted_recall": 0.7586206896551724,
            "glint_fpr": 0.010091743119266056,
            "glint_fpr_before_abstention": 0.024770642201834864,
            "part_accuracy": 0.7586206896551724,
            "part_accuracy_given_detected": 1.0,
            "occluded_accuracy": 0.42857142857142855,
            "mean_inference_ms": 1882.0546388888858,
            "counts": {
              "true": 29,
              "glint": 1090,
              "occluded": 7,
              "accepted": 71,
              "abstained": 150,
              "true_detected": 22,
              "glint_false_positive": 11,
              "correct_part": 22,
              "correct_occluded": 3,
              "true_detected_before_abstention": 23,
              "glint_false_positive_before_abstention": 27,
              "unmatched_alarms": 38
            }
          }
        },
        "daylight_glint_fpr": {
          "Rodrigues2025_2DBoxNearest": 0.19174311926605506,
          "PhysAttrib": 0.010091743119266056
        },
        "daylight_glint_counts": {
          "Rodrigues2025_2DBoxNearest": {
            "false_positives": 209,
            "references": 1090
          },
          "PhysAttrib": {
            "false_positives": 11,
            "references": 1090
          }
        },
        "unmatched_alarm_reduction_vs_rodrigues": 0.9996754965756349,
        "discharge_modes": {
          "mode_accuracy": 0.9166666666666666,
          "trend_accuracy": 0.9166666666666666,
          "flashover_recall": 1.0,
          "extinguishing_recall": 1.0,
          "extinguishing_flashover_fpr": 0.0,
          "evolution_counts": {
            "escalating_detected": 3,
            "escalating": 3,
            "extinguishing_correct": 2,
            "extinguishing": 2,
            "extinguishing_false_flashover": 0
          },
          "per_class": {
            "solar_glint": {
              "support": 7,
              "predicted": 10,
              "correct": 7,
              "precision": 0.7,
              "recall": 1.0
            },
            "corona": {
              "support": 22,
              "predicted": 19,
              "correct": 19,
              "precision": 1.0,
              "recall": 0.8636363636363636
            },
            "surface_arc": {
              "support": 4,
              "predicted": 4,
              "correct": 4,
              "precision": 1.0,
              "recall": 1.0
            },
            "flashover_risk": {
              "support": 3,
              "predicted": 3,
              "correct": 3,
              "precision": 1.0,
              "recall": 1.0
            }
          },
          "confusion": {
            "solar_glint": {
              "solar_glint": 7,
              "corona": 0,
              "surface_arc": 0,
              "flashover_risk": 0
            },
            "corona": {
              "solar_glint": 3,
              "corona": 19,
              "surface_arc": 0,
              "flashover_risk": 0
            },
            "surface_arc": {
              "solar_glint": 0,
              "corona": 0,
              "surface_arc": 4,
              "flashover_risk": 0
            },
            "flashover_risk": {
              "solar_glint": 0,
              "corona": 0,
              "surface_arc": 0,
              "flashover_risk": 3
            }
          },
          "trend_confusion": {
            "none": {
              "none": 7,
              "steady": 0,
              "extinguishing": 0,
              "escalating": 0
            },
            "steady": {
              "none": 3,
              "steady": 21,
              "extinguishing": 0,
              "escalating": 0
            },
            "extinguishing": {
              "none": 0,
              "steady": 0,
              "extinguishing": 2,
              "escalating": 0
            },
            "escalating": {
              "none": 0,
              "steady": 0,
              "extinguishing": 0,
              "escalating": 3
            }
          },
          "arc_subset": {
            "mode_accuracy": 1.0,
            "trend_accuracy": 1.0,
            "flashover_recall": 1.0,
            "extinguishing_recall": 1.0,
            "extinguishing_flashover_fpr": 0.0,
            "evolution_counts": {
              "escalating_detected": 3,
              "escalating": 3,
              "extinguishing_correct": 2,
              "extinguishing": 2,
              "extinguishing_false_flashover": 0
            },
            "per_class": {
              "solar_glint": {
                "support": 0,
                "predicted": 0,
                "correct": 0,
                "precision": null,
                "recall": null
              },
              "corona": {
                "support": 0,
                "predicted": 0,
                "correct": 0,
                "precision": null,
                "recall": null
              },
              "surface_arc": {
                "support": 4,
                "predicted": 4,
                "correct": 4,
                "precision": 1.0,
                "recall": 1.0
              },
              "flashover_risk": {
                "support": 3,
                "predicted": 3,
                "correct": 3,
                "precision": 1.0,
                "recall": 1.0
              }
            },
            "confusion": {
              "solar_glint": {
                "solar_glint": 0,
                "corona": 0,
                "surface_arc": 0,
                "flashover_risk": 0
              },
              "corona": {
                "solar_glint": 0,
                "corona": 0,
                "surface_arc": 0,
                "flashover_risk": 0
              },
              "surface_arc": {
                "solar_glint": 0,
                "corona": 0,
                "surface_arc": 4,
                "flashover_risk": 0
              },
              "flashover_risk": {
                "solar_glint": 0,
                "corona": 0,
                "surface_arc": 0,
                "flashover_risk": 3
              }
            },
            "trend_confusion": {
              "none": {
                "none": 0,
                "steady": 0,
                "extinguishing": 0,
                "escalating": 0
              },
              "steady": {
                "none": 0,
                "steady": 2,
                "extinguishing": 0,
                "escalating": 0
              },
              "extinguishing": {
                "none": 0,
                "steady": 0,
                "extinguishing": 2,
                "escalating": 0
              },
              "escalating": {
                "none": 0,
                "steady": 0,
                "extinguishing": 0,
                "escalating": 3
              }
            }
          },
          "dominant_part_count": 7,
          "dominant_part_correct": 7,
          "dominant_part_accuracy": 1.0,
          "dominant_part_id_only_accuracy": 1.0,
          "dominant_part_accuracy_all_discharges": 0.8620689655172413
        }
      },
      "studio_b_500kv": {
        "status": "evaluated",
        "expected_sequences": 6,
        "evaluated_sequences": 6,
        "aggregate": {
          "Rodrigues2025_2DBoxNearest": {
            "recall": 1.0,
            "accepted_recall": 1.0,
            "glint_fpr": 0.07653061224489796,
            "glint_fpr_before_abstention": 0.07653061224489796,
            "part_accuracy": 0.8,
            "part_accuracy_given_detected": 0.8,
            "occluded_accuracy": 0.0,
            "mean_inference_ms": 121.28531666663396,
            "counts": {
              "true": 5,
              "glint": 196,
              "occluded": 1,
              "accepted": 12067,
              "abstained": 0,
              "true_detected": 5,
              "glint_false_positive": 15,
              "correct_part": 4,
              "correct_occluded": 0,
              "true_detected_before_abstention": 5,
              "glint_false_positive_before_abstention": 15,
              "unmatched_alarms": 12047
            }
          },
          "PhysAttrib": {
            "recall": 0.6,
            "accepted_recall": 0.4,
            "glint_fpr": 0.015306122448979591,
            "glint_fpr_before_abstention": 0.025510204081632654,
            "part_accuracy": 0.4,
            "part_accuracy_given_detected": 1.0,
            "occluded_accuracy": 0.0,
            "mean_inference_ms": 1364.2002000000275,
            "counts": {
              "true": 5,
              "glint": 196,
              "occluded": 1,
              "accepted": 6,
              "abstained": 6,
              "true_detected": 2,
              "glint_false_positive": 3,
              "correct_part": 2,
              "correct_occluded": 0,
              "true_detected_before_abstention": 3,
              "glint_false_positive_before_abstention": 5,
              "unmatched_alarms": 1
            }
          }
        },
        "daylight_glint_fpr": {
          "Rodrigues2025_2DBoxNearest": 0.07653061224489796,
          "PhysAttrib": 0.015306122448979591
        },
        "daylight_glint_counts": {
          "Rodrigues2025_2DBoxNearest": {
            "false_positives": 15,
            "references": 196
          },
          "PhysAttrib": {
            "false_positives": 3,
            "references": 196
          }
        },
        "unmatched_alarm_reduction_vs_rodrigues": 0.9999169917821864,
        "discharge_modes": {
          "mode_accuracy": 0.8333333333333334,
          "trend_accuracy": 0.8333333333333334,
          "flashover_recall": 1.0,
          "extinguishing_recall": 1.0,
          "extinguishing_flashover_fpr": 0.0,
          "evolution_counts": {
            "escalating_detected": 1,
            "escalating": 1,
            "extinguishing_correct": 1,
            "extinguishing": 1,
            "extinguishing_false_flashover": 0
          },
          "per_class": {
            "solar_glint": {
              "support": 1,
              "predicted": 2,
              "correct": 1,
              "precision": 0.5,
              "recall": 1.0
            },
            "corona": {
              "support": 3,
              "predicted": 2,
              "correct": 2,
              "precision": 1.0,
              "recall": 0.6666666666666666
            },
            "surface_arc": {
              "support": 1,
              "predicted": 1,
              "correct": 1,
              "precision": 1.0,
              "recall": 1.0
            },
            "flashover_risk": {
              "support": 1,
              "predicted": 1,
              "correct": 1,
              "precision": 1.0,
              "recall": 1.0
            }
          },
          "confusion": {
            "solar_glint": {
              "solar_glint": 1,
              "corona": 0,
              "surface_arc": 0,
              "flashover_risk": 0
            },
            "corona": {
              "solar_glint": 1,
              "corona": 2,
              "surface_arc": 0,
              "flashover_risk": 0
            },
            "surface_arc": {
              "solar_glint": 0,
              "corona": 0,
              "surface_arc": 1,
              "flashover_risk": 0
            },
            "flashover_risk": {
              "solar_glint": 0,
              "corona": 0,
              "surface_arc": 0,
              "flashover_risk": 1
            }
          },
          "trend_confusion": {
            "none": {
              "none": 1,
              "steady": 0,
              "extinguishing": 0,
              "escalating": 0
            },
            "steady": {
              "none": 1,
              "steady": 2,
              "extinguishing": 0,
              "escalating": 0
            },
            "extinguishing": {
              "none": 0,
              "steady": 0,
              "extinguishing": 1,
              "escalating": 0
            },
            "escalating": {
              "none": 0,
              "steady": 0,
              "extinguishing": 0,
              "escalating": 1
            }
          },
          "arc_subset": {
            "mode_accuracy": 1.0,
            "trend_accuracy": 1.0,
            "flashover_recall": 1.0,
            "extinguishing_recall": 1.0,
            "extinguishing_flashover_fpr": 0.0,
            "evolution_counts": {
              "escalating_detected": 1,
              "escalating": 1,
              "extinguishing_correct": 1,
              "extinguishing": 1,
              "extinguishing_false_flashover": 0
            },
            "per_class": {
              "solar_glint": {
                "support": 0,
                "predicted": 0,
                "correct": 0,
                "precision": null,
                "recall": null
              },
              "corona": {
                "support": 0,
                "predicted": 0,
                "correct": 0,
                "precision": null,
                "recall": null
              },
              "surface_arc": {
                "support": 1,
                "predicted": 1,
                "correct": 1,
                "precision": 1.0,
                "recall": 1.0
              },
              "flashover_risk": {
                "support": 1,
                "predicted": 1,
                "correct": 1,
                "precision": 1.0,
                "recall": 1.0
              }
            },
            "confusion": {
              "solar_glint": {
                "solar_glint": 0,
                "corona": 0,
                "surface_arc": 0,
                "flashover_risk": 0
              },
              "corona": {
                "solar_glint": 0,
                "corona": 0,
                "surface_arc": 0,
                "flashover_risk": 0
              },
              "surface_arc": {
                "solar_glint": 0,
                "corona": 0,
                "surface_arc": 1,
                "flashover_risk": 0
              },
              "flashover_risk": {
                "solar_glint": 0,
                "corona": 0,
                "surface_arc": 0,
                "flashover_risk": 1
              }
            },
            "trend_confusion": {
              "none": {
                "none": 0,
                "steady": 0,
                "extinguishing": 0,
                "escalating": 0
              },
              "steady": {
                "none": 0,
                "steady": 0,
                "extinguishing": 0,
                "escalating": 0
              },
              "extinguishing": {
                "none": 0,
                "steady": 0,
                "extinguishing": 1,
                "escalating": 0
              },
              "escalating": {
                "none": 0,
                "steady": 0,
                "extinguishing": 0,
                "escalating": 1
              }
            }
          },
          "dominant_part_count": 2,
          "dominant_part_correct": 2,
          "dominant_part_accuracy": 1.0,
          "dominant_part_id_only_accuracy": 1.0,
          "dominant_part_accuracy_all_discharges": 0.8
        }
      },
      "studio_c_gis": {
        "status": "evaluated",
        "expected_sequences": 6,
        "evaluated_sequences": 6,
        "aggregate": {
          "Rodrigues2025_2DBoxNearest": {
            "recall": 1.0,
            "accepted_recall": 1.0,
            "glint_fpr": 0.1067193675889328,
            "glint_fpr_before_abstention": 0.1067193675889328,
            "part_accuracy": 0.6,
            "part_accuracy_given_detected": 0.6,
            "occluded_accuracy": 0.0,
            "mean_inference_ms": 161.37093333331146,
            "counts": {
              "true": 5,
              "glint": 253,
              "occluded": 2,
              "accepted": 2473,
              "abstained": 0,
              "true_detected": 5,
              "glint_false_positive": 27,
              "correct_part": 3,
              "correct_occluded": 0,
              "true_detected_before_abstention": 5,
              "glint_false_positive_before_abstention": 27,
              "unmatched_alarms": 2441
            }
          },
          "PhysAttrib": {
            "recall": 0.8,
            "accepted_recall": 0.6,
            "glint_fpr": 0.011857707509881422,
            "glint_fpr_before_abstention": 0.043478260869565216,
            "part_accuracy": 0.6,
            "part_accuracy_given_detected": 1.0,
            "occluded_accuracy": 0.5,
            "mean_inference_ms": 1609.2928666666542,
            "counts": {
              "true": 5,
              "glint": 253,
              "occluded": 2,
              "accepted": 10,
              "abstained": 59,
              "true_detected": 3,
              "glint_false_positive": 3,
              "correct_part": 3,
              "correct_occluded": 1,
              "true_detected_before_abstention": 4,
              "glint_false_positive_before_abstention": 11,
              "unmatched_alarms": 4
            }
          }
        },
        "daylight_glint_fpr": {
          "Rodrigues2025_2DBoxNearest": 0.1067193675889328,
          "PhysAttrib": 0.011857707509881422
        },
        "daylight_glint_counts": {
          "Rodrigues2025_2DBoxNearest": {
            "false_positives": 27,
            "references": 253
          },
          "PhysAttrib": {
            "false_positives": 3,
            "references": 253
          }
        },
        "unmatched_alarm_reduction_vs_rodrigues": 0.9983613273248668,
        "discharge_modes": {
          "mode_accuracy": 0.8333333333333334,
          "trend_accuracy": 0.8333333333333334,
          "flashover_recall": 1.0,
          "extinguishing_recall": null,
          "extinguishing_flashover_fpr": null,
          "evolution_counts": {
            "escalating_detected": 1,
            "escalating": 1,
            "extinguishing_correct": 0,
            "extinguishing": 0,
            "extinguishing_false_flashover": 0
          },
          "per_class": {
            "solar_glint": {
              "support": 1,
              "predicted": 2,
              "correct": 1,
              "precision": 0.5,
              "recall": 1.0
            },
            "corona": {
              "support": 3,
              "predicted": 2,
              "correct": 2,
              "precision": 1.0,
              "recall": 0.6666666666666666
            },
            "surface_arc": {
              "support": 1,
              "predicted": 1,
              "correct": 1,
              "precision": 1.0,
              "recall": 1.0
            },
            "flashover_risk": {
              "support": 1,
              "predicted": 1,
              "correct": 1,
              "precision": 1.0,
              "recall": 1.0
            }
          },
          "confusion": {
            "solar_glint": {
              "solar_glint": 1,
              "corona": 0,
              "surface_arc": 0,
              "flashover_risk": 0
            },
            "corona": {
              "solar_glint": 1,
              "corona": 2,
              "surface_arc": 0,
              "flashover_risk": 0
            },
            "surface_arc": {
              "solar_glint": 0,
              "corona": 0,
              "surface_arc": 1,
              "flashover_risk": 0
            },
            "flashover_risk": {
              "solar_glint": 0,
              "corona": 0,
              "surface_arc": 0,
              "flashover_risk": 1
            }
          },
          "trend_confusion": {
            "none": {
              "none": 1,
              "steady": 0,
              "extinguishing": 0,
              "escalating": 0
            },
            "steady": {
              "none": 1,
              "steady": 3,
              "extinguishing": 0,
              "escalating": 0
            },
            "extinguishing": {
              "none": 0,
              "steady": 0,
              "extinguishing": 0,
              "escalating": 0
            },
            "escalating": {
              "none": 0,
              "steady": 0,
              "extinguishing": 0,
              "escalating": 1
            }
          },
          "arc_subset": {
            "mode_accuracy": 1.0,
            "trend_accuracy": 1.0,
            "flashover_recall": 1.0,
            "extinguishing_recall": null,
            "extinguishing_flashover_fpr": null,
            "evolution_counts": {
              "escalating_detected": 1,
              "escalating": 1,
              "extinguishing_correct": 0,
              "extinguishing": 0,
              "extinguishing_false_flashover": 0
            },
            "per_class": {
              "solar_glint": {
                "support": 0,
                "predicted": 0,
                "correct": 0,
                "precision": null,
                "recall": null
              },
              "corona": {
                "support": 0,
                "predicted": 0,
                "correct": 0,
                "precision": null,
                "recall": null
              },
              "surface_arc": {
                "support": 1,
                "predicted": 1,
                "correct": 1,
                "precision": 1.0,
                "recall": 1.0
              },
              "flashover_risk": {
                "support": 1,
                "predicted": 1,
                "correct": 1,
                "precision": 1.0,
                "recall": 1.0
              }
            },
            "confusion": {
              "solar_glint": {
                "solar_glint": 0,
                "corona": 0,
                "surface_arc": 0,
                "flashover_risk": 0
              },
              "corona": {
                "solar_glint": 0,
                "corona": 0,
                "surface_arc": 0,
                "flashover_risk": 0
              },
              "surface_arc": {
                "solar_glint": 0,
                "corona": 0,
                "surface_arc": 1,
                "flashover_risk": 0
              },
              "flashover_risk": {
                "solar_glint": 0,
                "corona": 0,
                "surface_arc": 0,
                "flashover_risk": 1
              }
            },
            "trend_confusion": {
              "none": {
                "none": 0,
                "steady": 0,
                "extinguishing": 0,
                "escalating": 0
              },
              "steady": {
                "none": 0,
                "steady": 1,
                "extinguishing": 0,
                "escalating": 0
              },
              "extinguishing": {
                "none": 0,
                "steady": 0,
                "extinguishing": 0,
                "escalating": 0
              },
              "escalating": {
                "none": 0,
                "steady": 0,
                "extinguishing": 0,
                "escalating": 1
              }
            }
          },
          "dominant_part_count": 2,
          "dominant_part_correct": 2,
          "dominant_part_accuracy": 1.0,
          "dominant_part_id_only_accuracy": 1.0,
          "dominant_part_accuracy_all_discharges": 0.8
        }
      }
    }
  },
  "scenarios": [
    {
      "seq_id": "seq_0001",
      "group_tag": "hero",
      "title": "场景1：前景钢化玻璃绝缘子半遮挡套管弱电晕 + 烈日金具强反光",
      "render_tier": "ultra_hd_1920x1080_128spp",
      "scenario_type": "occluded_weak_corona_with_glint",
      "is_night": false,
      "ambient_klux": 82.0,
      "snr_db": 4.2,
      "gain": 1.0,
      "baseline_m": 0.09,
      "fx": 1640.0,
      "fps": 30.0,
      "gt_event": {
        "target_instance_id": 2,
        "target_class": "bushing",
        "target_name": "Bushing_Mid_Host",
        "target_depth_m": 10.03,
        "mean_occlusion_ratio": 0.41,
        "discharge_type": "occluded_weak_corona",
        "trend_label": null,
        "arc_lengths_m": null
      },
      "method_stats": {
        "Rodrigues2025_2DBoxNearest": {
          "inference_ms": 164.0,
          "counts": {
            "true": 1,
            "glint": 56,
            "occluded": 1,
            "accepted": 83,
            "abstained": 0,
            "true_detected": 1,
            "glint_false_positive": 13,
            "correct_part": 0,
            "correct_occluded": 0,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 13,
            "unmatched_alarms": 69
          }
        },
        "SingleFrameDirectOverlay": {
          "inference_ms": 128.4,
          "counts": {
            "true": 1,
            "glint": 56,
            "occluded": 1,
            "accepted": 67,
            "abstained": 16,
            "true_detected": 1,
            "glint_false_positive": 9,
            "correct_part": 0,
            "correct_occluded": 0,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 13,
            "unmatched_alarms": 57
          }
        },
        "OtsuMultiFrameAvg": {
          "inference_ms": 442.3,
          "counts": {
            "true": 1,
            "glint": 56,
            "occluded": 1,
            "accepted": 866,
            "abstained": 2014,
            "true_detected": 0,
            "glint_false_positive": 20,
            "correct_part": 0,
            "correct_occluded": 0,
            "true_detected_before_abstention": 0,
            "glint_false_positive_before_abstention": 30,
            "unmatched_alarms": 846
          }
        },
        "PhysAttrib": {
          "inference_ms": 1968.4,
          "counts": {
            "true": 1,
            "glint": 56,
            "occluded": 1,
            "accepted": 1,
            "abstained": 3,
            "true_detected": 1,
            "glint_false_positive": 0,
            "correct_part": 1,
            "correct_occluded": 1,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 0,
            "unmatched_alarms": 0
          }
        }
      },
      "top_phys_candidates": [
        {
          "is_true_discharge": true,
          "abstain": false,
          "pred_instance_id": 2,
          "part_name": "Bushing_Mid_Host",
          "confidence": 0.937,
          "glrt_2log_lr": 17860.8,
          "persistence": 1.0,
          "lock_residual_px": 3.87,
          "modulation_r2": 0.4,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.004,
          "conformal_group": "occluded_risk",
          "depth_m": 10.6,
          "A_phys_cm2": 114.9,
          "L_phys_cm": 17.9,
          "I_eq": 6729.1,
          "severity": "中度电晕",
          "reposition_plan": {
            "direction": "右移",
            "delta_x_m": 0.10802398726554453,
            "delta_pitch_deg": 8.355468019467587,
            "front_depth_m": 6.8406829833984375,
            "target_depth_m": 10.539098739624023,
            "geometry_only": true,
            "target_hypothesis": 2,
            "foreground_instance_id": 1
          }
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.769,
          "glrt_2log_lr": 1147.3,
          "persistence": 0.58,
          "lock_residual_px": 7.3,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.769,
          "conformal_group": "clear",
          "depth_m": 10.03,
          "A_phys_cm2": 6.0,
          "L_phys_cm": 3.2,
          "I_eq": 822.6,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.901,
          "glrt_2log_lr": 2012.7,
          "persistence": 0.5,
          "lock_residual_px": 6.42,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.901,
          "conformal_group": "clear",
          "depth_m": 10.13,
          "A_phys_cm2": 8.0,
          "L_phys_cm": 3.5,
          "I_eq": 1540.1,
          "severity": null,
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.925,
          "glrt_2log_lr": 6270.7,
          "persistence": 0.5,
          "lock_residual_px": 14.38,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.925,
          "conformal_group": "clear",
          "depth_m": 6.96,
          "A_phys_cm2": 8.8,
          "L_phys_cm": 3.5,
          "I_eq": 1570.3,
          "severity": null,
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.923,
          "glrt_2log_lr": 2991.4,
          "persistence": 1.0,
          "lock_residual_px": 3.55,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.62,
          "reflection_prob": 0.923,
          "conformal_group": "clear",
          "depth_m": 6.94,
          "A_phys_cm2": 5.4,
          "L_phys_cm": 5.0,
          "I_eq": 431.0,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.957,
          "glrt_2log_lr": 6313.2,
          "persistence": 0.42,
          "lock_residual_px": 4.97,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.957,
          "conformal_group": "clear",
          "depth_m": 6.89,
          "A_phys_cm2": 8.6,
          "L_phys_cm": 3.5,
          "I_eq": 1572.0,
          "severity": null,
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.97,
          "glrt_2log_lr": 3393.5,
          "persistence": 0.42,
          "lock_residual_px": 9.37,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.97,
          "conformal_group": "clear",
          "depth_m": 6.79,
          "A_phys_cm2": 6.0,
          "L_phys_cm": 3.0,
          "I_eq": 1045.3,
          "severity": null,
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.971,
          "glrt_2log_lr": 1139.6,
          "persistence": 0.42,
          "lock_residual_px": 9.94,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.971,
          "conformal_group": "clear",
          "depth_m": 10.04,
          "A_phys_cm2": 7.5,
          "L_phys_cm": 3.3,
          "I_eq": 1565.8,
          "severity": null,
          "reposition_plan": null
        }
      ],
      "telemetry": {
        "seq_id": "seq_0001",
        "has_discharge": true,
        "part_name": "#2 Bushing_Mid_Host",
        "part_class": "bushing",
        "confidence": 0.937,
        "conformal_group": "occluded_risk",
        "conformal_abstain": false,
        "conformal_candidate_names": [
          "#2 bushing (94%)",
          "#1 insulator_string (6%)"
        ],
        "est_depth_m": 10.6,
        "area_px": 275.0,
        "area_phys_cm2": 114.9,
        "major_axis_cm": 17.9,
        "aspect_ratio": 1.53,
        "i_eq": 6729.1,
        "severity_tier": "中度电晕",
        "modulation_r2": 0.4,
        "lock_residual_px": 3.87,
        "glrt_2log_lr": 17860.8,
        "persistence": 1.0,
        "discharge_mode": "corona",
        "trend_label": "steady",
        "flashover_warning": "关注",
        "escalation_index": 0.0,
        "arc_length_cm_max": 19.7,
        "i_eq_max": 4251.6,
        "trend_slopes": {
          "saturation_frames": 0.0,
          "arc_length_cm_max": 19.72,
          "arc_length_cm_mean": 16.276,
          "length_slope_cm_s": -9.048,
          "area_slope_cm2_s": -136.425,
          "log_intensity_slope_per_s": -2.732,
          "length_growth_ratio": 0.854,
          "area_growth_ratio": 0.597,
          "intensity_growth_ratio": 0.644,
          "blue_white_score_dn": 0.678
        },
        "reposition_plan": {
          "needed": true,
          "direction": "right",
          "direction_zh": "右移",
          "lateral_shift_m": 0.11,
          "tilt_delta_deg": 8.4,
          "front_depth_m": 6.84,
          "target_depth_m": 10.54
        }
      },
      "mode_classifier": {
        "predicted_class": "corona",
        "predicted_trend": "steady",
        "warning_level": "关注",
        "escalation_index": 0.0,
        "features": {
          "source": "phys_point",
          "frames_observed": 12,
          "frame_count": 12,
          "modulation_r2": 0.40081922968404116,
          "legacy_modulation_r2": 0.40081922968404116,
          "log_modulation_r2": null,
          "L_phys_cm": {
            "mean": 16.27594344304774,
            "max": 19.720314715343708,
            "median": 17.092313989288392,
            "ratio": 0.8538755824372026,
            "slope": -9.04804696662432,
            "fitted_change": -0.194099945927433
          },
          "A_phys_cm2": {
            "mean": 96.14060955690807,
            "max": 133.08016321176018,
            "median": 112.02197500706546,
            "ratio": 0.5973455518932931,
            "slope": -136.42544852528619,
            "fitted_change": -0.44654331845262113
          },
          "I_eq": {
            "mean": 2527.53080522492,
            "max": 4251.606065094714,
            "median": 2648.6960220587334,
            "ratio": 0.6437014268916341,
            "slope": -2.732466831975751,
            "fitted_change": -1.0019045050577753
          },
          "aspect_ratio": {
            "mean": 1.7124512723814018,
            "max": 2.468016893063997,
            "median": 1.589489148491606,
            "ratio": 1.2347388058836521,
            "slope": 2.3687419815266986,
            "fitted_change": 0.5464263328780921
          },
          "blue_white_contrast_dn": {
            "mean": 0.7185306039949259,
            "max": 1.7063690423965454,
            "median": 0.6776720285415649,
            "ratio": 0.9409348487059127,
            "slope": 0.465061292052269,
            "fitted_change": 0.2516297951967773
          },
          "blue_white_fraction": {
            "mean": 0.5756053111963305,
            "max": 0.7650273224043715,
            "median": 0.5458788305741458,
            "ratio": 1.324776437048567,
            "slope": 0.6378169997095828,
            "fitted_change": 0.4284215106507622
          },
          "part_axis_alignment": {
            "mean": 0.9009179487592452,
            "max": 0.9935176177173486,
            "median": 0.9167879190468659,
            "ratio": 1.003808112404082,
            "slope": 0.017044121032662733,
            "fitted_change": 0.0068167467256843245
          },
          "median_depth_m": 10.553934097290039,
          "saturation_frames": 0,
          "arc_length_cm_max": 19.720314715343708,
          "arc_length_cm_mean": 16.27594344304774,
          "I_eq_max": 4251.606065094714,
          "I_eq_mean": 2527.53080522492,
          "length_slope_cm_s": -9.04804696662432,
          "area_slope_cm2_s": -136.42544852528619,
          "log_intensity_slope_per_s": -2.732466831975751,
          "length_growth_ratio": 0.8538755824372026,
          "area_growth_ratio": 0.5973455518932931,
          "intensity_growth_ratio": 0.6437014268916341,
          "blue_white_score_dn": 0.6776720285415649,
          "phys_discharge_probability": 0.9959348578507912,
          "point_evidence": 4.847644108284651,
          "has_discharge_evidence": true,
          "daylight_score": 1.0
        }
      },
      "diagnosis_report": {
        "fault_type": "中度电晕放电（套管中部）",
        "risk_level": "一般",
        "risk_code": "minor",
        "health_score": 78,
        "summary_one_liner": "2号套管中部检出中度电晕，等效电流6729.1，趋势平稳，需关注污闪风险",
        "physical_evidence": [
          "等效放电电流I_eq=6729.1，属中度电晕区间，置信度0.937",
          "物理面积A_phys=114.9 cm²，长轴17.9 cm，长宽比1.53，放电区域形态稳定",
          "调制R²=0.4，锁残差r_lock=3.87 px，GLRT 2logLR=17860.8，检测显著",
          "趋势斜率：长度-9.048 cm/s，面积-136.425 cm²/s，强度-2.732 /s，演化平稳"
        ],
        "trend_assessment": "放电特征量呈负斜率，趋势平稳，无升级迹象；但存在污闪关注预警，需防范表面污秽导致放电加剧。",
        "maintenance_actions": [
          "加强紫外巡检频次，每周一次，重点监测放电量变化",
          "安排清扫套管表面污秽，检查增爬裙完好性",
          "结合停电机会测量绝缘电阻并开展耐压试验"
        ],
        "robot_reposition_cmd": "机器狗右移0.11米，仰角增加8.4度，目标深度10.54米，对#2套管中部复拍，排除遮挡并确认放电细节。",
        "generator_meta": {
          "provider": "DeepSeek-V4.1-Flash (Non-Thinking)",
          "model": "deepseek-flash",
          "thinking": "disabled",
          "cached": true,
          "prompt_tokens": 748,
          "completion_tokens": 356,
          "total_tokens": 1104
        }
      },
      "frames": [
        {
          "frame": 0,
          "base": "assets/seq_0001/base_00.jpg",
          "phys": "assets/seq_0001/phys_00.jpg",
          "uv": "assets/seq_0001/uv_00.jpg",
          "depth": "assets/seq_0001/depth_00.jpg",
          "gt": "assets/seq_0001/gt_00.jpg"
        },
        {
          "frame": 1,
          "base": "assets/seq_0001/base_01.jpg",
          "phys": "assets/seq_0001/phys_01.jpg",
          "uv": "assets/seq_0001/uv_01.jpg",
          "depth": "assets/seq_0001/depth_01.jpg",
          "gt": "assets/seq_0001/gt_01.jpg"
        },
        {
          "frame": 2,
          "base": "assets/seq_0001/base_02.jpg",
          "phys": "assets/seq_0001/phys_02.jpg",
          "uv": "assets/seq_0001/uv_02.jpg",
          "depth": "assets/seq_0001/depth_02.jpg",
          "gt": "assets/seq_0001/gt_02.jpg"
        },
        {
          "frame": 3,
          "base": "assets/seq_0001/base_03.jpg",
          "phys": "assets/seq_0001/phys_03.jpg",
          "uv": "assets/seq_0001/uv_03.jpg",
          "depth": "assets/seq_0001/depth_03.jpg",
          "gt": "assets/seq_0001/gt_03.jpg"
        },
        {
          "frame": 4,
          "base": "assets/seq_0001/base_04.jpg",
          "phys": "assets/seq_0001/phys_04.jpg",
          "uv": "assets/seq_0001/uv_04.jpg",
          "depth": "assets/seq_0001/depth_04.jpg",
          "gt": "assets/seq_0001/gt_04.jpg"
        },
        {
          "frame": 5,
          "base": "assets/seq_0001/base_05.jpg",
          "phys": "assets/seq_0001/phys_05.jpg",
          "uv": "assets/seq_0001/uv_05.jpg",
          "depth": "assets/seq_0001/depth_05.jpg",
          "gt": "assets/seq_0001/gt_05.jpg"
        },
        {
          "frame": 6,
          "base": "assets/seq_0001/base_06.jpg",
          "phys": "assets/seq_0001/phys_06.jpg",
          "uv": "assets/seq_0001/uv_06.jpg",
          "depth": "assets/seq_0001/depth_06.jpg",
          "gt": "assets/seq_0001/gt_06.jpg"
        },
        {
          "frame": 7,
          "base": "assets/seq_0001/base_07.jpg",
          "phys": "assets/seq_0001/phys_07.jpg",
          "uv": "assets/seq_0001/uv_07.jpg",
          "depth": "assets/seq_0001/depth_07.jpg",
          "gt": "assets/seq_0001/gt_07.jpg"
        },
        {
          "frame": 8,
          "base": "assets/seq_0001/base_08.jpg",
          "phys": "assets/seq_0001/phys_08.jpg",
          "uv": "assets/seq_0001/uv_08.jpg",
          "depth": "assets/seq_0001/depth_08.jpg",
          "gt": "assets/seq_0001/gt_08.jpg"
        },
        {
          "frame": 9,
          "base": "assets/seq_0001/base_09.jpg",
          "phys": "assets/seq_0001/phys_09.jpg",
          "uv": "assets/seq_0001/uv_09.jpg",
          "depth": "assets/seq_0001/depth_09.jpg",
          "gt": "assets/seq_0001/gt_09.jpg"
        },
        {
          "frame": 10,
          "base": "assets/seq_0001/base_10.jpg",
          "phys": "assets/seq_0001/phys_10.jpg",
          "uv": "assets/seq_0001/uv_10.jpg",
          "depth": "assets/seq_0001/depth_10.jpg",
          "gt": "assets/seq_0001/gt_10.jpg"
        },
        {
          "frame": 11,
          "base": "assets/seq_0001/base_11.jpg",
          "phys": "assets/seq_0001/phys_11.jpg",
          "uv": "assets/seq_0001/uv_11.jpg",
          "depth": "assets/seq_0001/depth_11.jpg",
          "gt": "assets/seq_0001/gt_11.jpg"
        }
      ]
    },
    {
      "seq_id": "seq_0002",
      "group_tag": "hero",
      "title": "场景2：18m远距离极暗弱电晕（SNR≈2.2dB）+ 烈日宽带噪声淹没",
      "render_tier": "ultra_hd_1920x1080_128spp",
      "scenario_type": "long_range_ultra_weak_corona",
      "is_night": false,
      "ambient_klux": 88.0,
      "snr_db": 2.2,
      "gain": 1.35,
      "baseline_m": 0.1,
      "fx": 1640.0,
      "fps": 30.0,
      "gt_event": {
        "target_instance_id": 1,
        "target_class": "busbar_fitting",
        "target_name": "Busbar_Far_Host",
        "target_depth_m": 17.68,
        "mean_occlusion_ratio": 0.0,
        "discharge_type": "ultra_weak_corona",
        "trend_label": null,
        "arc_lengths_m": null
      },
      "method_stats": {
        "Rodrigues2025_2DBoxNearest": {
          "inference_ms": 598.6,
          "counts": {
            "true": 1,
            "glint": 17,
            "occluded": 0,
            "accepted": 10233,
            "abstained": 0,
            "true_detected": 1,
            "glint_false_positive": 5,
            "correct_part": 1,
            "correct_occluded": 0,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 5,
            "unmatched_alarms": 10227
          }
        },
        "SingleFrameDirectOverlay": {
          "inference_ms": 570.9,
          "counts": {
            "true": 1,
            "glint": 17,
            "occluded": 0,
            "accepted": 1409,
            "abstained": 8824,
            "true_detected": 1,
            "glint_false_positive": 5,
            "correct_part": 1,
            "correct_occluded": 0,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 5,
            "unmatched_alarms": 1403
          }
        },
        "OtsuMultiFrameAvg": {
          "inference_ms": 429.2,
          "counts": {
            "true": 1,
            "glint": 17,
            "occluded": 0,
            "accepted": 515,
            "abstained": 2961,
            "true_detected": 0,
            "glint_false_positive": 12,
            "correct_part": 0,
            "correct_occluded": 0,
            "true_detected_before_abstention": 0,
            "glint_false_positive_before_abstention": 12,
            "unmatched_alarms": 503
          }
        },
        "PhysAttrib": {
          "inference_ms": 1963.9,
          "counts": {
            "true": 1,
            "glint": 17,
            "occluded": 0,
            "accepted": 7,
            "abstained": 14,
            "true_detected": 1,
            "glint_false_positive": 0,
            "correct_part": 1,
            "correct_occluded": 0,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 1,
            "unmatched_alarms": 6
          }
        }
      },
      "top_phys_candidates": [
        {
          "is_true_discharge": true,
          "abstain": false,
          "pred_instance_id": 1,
          "part_name": "Busbar_Far_Host",
          "confidence": 0.966,
          "glrt_2log_lr": 9683.4,
          "persistence": 1.0,
          "lock_residual_px": 4.24,
          "modulation_r2": 0.6,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.013,
          "conformal_group": "clear",
          "depth_m": 17.71,
          "A_phys_cm2": 225.0,
          "L_phys_cm": 21.1,
          "I_eq": 16193.5,
          "severity": "中度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": true,
          "abstain": false,
          "pred_instance_id": 2,
          "part_name": "Insulator_CenterFar",
          "confidence": 0.879,
          "glrt_2log_lr": 384.5,
          "persistence": 1.0,
          "lock_residual_px": 1.46,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.26,
          "reflection_prob": 0.103,
          "conformal_group": "clear",
          "depth_m": 16.75,
          "A_phys_cm2": 14.6,
          "L_phys_cm": 4.5,
          "I_eq": 1229.3,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": true,
          "abstain": false,
          "pred_instance_id": 11,
          "part_name": "Gantry_MidFar",
          "confidence": 0.808,
          "glrt_2log_lr": 399.5,
          "persistence": 1.0,
          "lock_residual_px": 2.72,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.3,
          "reflection_prob": 0.17,
          "conformal_group": "clear",
          "depth_m": 17.06,
          "A_phys_cm2": 30.3,
          "L_phys_cm": 8.8,
          "I_eq": 1545.0,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": true,
          "abstain": false,
          "pred_instance_id": 10,
          "part_name": "Gantry_BackBay",
          "confidence": 0.787,
          "glrt_2log_lr": 333.5,
          "persistence": 1.0,
          "lock_residual_px": 3.68,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.18,
          "reflection_prob": 0.047,
          "conformal_group": "occluded_risk",
          "depth_m": 19.67,
          "A_phys_cm2": 44.6,
          "L_phys_cm": 10.9,
          "I_eq": 1709.7,
          "severity": "轻度电晕",
          "reposition_plan": {
            "direction": "右移",
            "delta_x_m": 0.7580007836819906,
            "delta_pitch_deg": 8.435354793451125,
            "front_depth_m": 17.422513961791992,
            "target_depth_m": 19.67353057861328,
            "geometry_only": true,
            "target_hypothesis": 10,
            "foreground_instance_id": 11
          }
        },
        {
          "is_true_discharge": true,
          "abstain": false,
          "pred_instance_id": 10,
          "part_name": "Gantry_BackBay",
          "confidence": 0.787,
          "glrt_2log_lr": 338.6,
          "persistence": 1.0,
          "lock_residual_px": 2.93,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.25,
          "reflection_prob": 0.085,
          "conformal_group": "occluded_risk",
          "depth_m": 19.31,
          "A_phys_cm2": 31.9,
          "L_phys_cm": 9.9,
          "I_eq": 1592.5,
          "severity": "轻度电晕",
          "reposition_plan": {
            "direction": "左移",
            "delta_x_m": 50.31117954495308,
            "delta_pitch_deg": 3.1406296333833597,
            "front_depth_m": 17.46402931213379,
            "target_depth_m": 19.318729400634766,
            "geometry_only": true,
            "target_hypothesis": 10,
            "foreground_instance_id": 11
          }
        },
        {
          "is_true_discharge": true,
          "abstain": false,
          "pred_instance_id": 10,
          "part_name": "Gantry_BackBay",
          "confidence": 0.724,
          "glrt_2log_lr": 424.2,
          "persistence": 1.0,
          "lock_residual_px": 2.52,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.21,
          "reflection_prob": 0.053,
          "conformal_group": "occluded_risk",
          "depth_m": 19.32,
          "A_phys_cm2": 18.0,
          "L_phys_cm": 6.3,
          "I_eq": 1498.3,
          "severity": "轻度电晕",
          "reposition_plan": {
            "direction": "左移",
            "delta_x_m": 31.233784745198825,
            "delta_pitch_deg": 4.9543168082917335,
            "front_depth_m": 17.441936492919922,
            "target_depth_m": 19.29757308959961,
            "geometry_only": true,
            "target_hypothesis": 10,
            "foreground_instance_id": 11
          }
        },
        {
          "is_true_discharge": true,
          "abstain": false,
          "pred_instance_id": 10,
          "part_name": "Gantry_BackBay",
          "confidence": 0.699,
          "glrt_2log_lr": 482.6,
          "persistence": 1.0,
          "lock_residual_px": 2.22,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.27,
          "reflection_prob": 0.088,
          "conformal_group": "occluded_risk",
          "depth_m": 19.27,
          "A_phys_cm2": 29.0,
          "L_phys_cm": 12.0,
          "I_eq": 2026.2,
          "severity": "轻度电晕",
          "reposition_plan": {
            "direction": "左移",
            "delta_x_m": 0.6785794063269364,
            "delta_pitch_deg": 7.798251774388966,
            "front_depth_m": 17.00511932373047,
            "target_depth_m": 19.26278305053711,
            "geometry_only": true,
            "target_hypothesis": 10,
            "foreground_instance_id": 11
          }
        },
        {
          "is_true_discharge": true,
          "abstain": true,
          "pred_instance_id": null,
          "part_name": "复拍候选集: Gantry_BackBay(59%) / Gantry_MidFar(19%)",
          "confidence": 0.592,
          "glrt_2log_lr": 348.8,
          "persistence": 1.0,
          "lock_residual_px": 4.63,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.3,
          "reflection_prob": 0.211,
          "conformal_group": "occluded_risk",
          "depth_m": 19.74,
          "A_phys_cm2": 40.6,
          "L_phys_cm": 12.9,
          "I_eq": 2100.5,
          "severity": "轻度电晕",
          "reposition_plan": {
            "direction": "左移",
            "delta_x_m": 0.6549180036864546,
            "delta_pitch_deg": 7.779637515844892,
            "front_depth_m": 17.03096580505371,
            "target_depth_m": 19.73160743713379,
            "geometry_only": true,
            "target_hypothesis": 10,
            "foreground_instance_id": 11
          }
        }
      ],
      "telemetry": {
        "seq_id": "seq_0002",
        "has_discharge": true,
        "part_name": "#1 Busbar_Far_Host",
        "part_class": "busbar_fitting",
        "confidence": 0.966,
        "conformal_group": "clear",
        "conformal_abstain": false,
        "conformal_candidate_names": [
          "#1 busbar_fitting (97%)"
        ],
        "est_depth_m": 17.71,
        "area_px": 193.0,
        "area_phys_cm2": 225.0,
        "major_axis_cm": 21.1,
        "aspect_ratio": 1.25,
        "i_eq": 16193.5,
        "severity_tier": "中度电晕",
        "modulation_r2": 0.6,
        "lock_residual_px": 4.24,
        "glrt_2log_lr": 9683.4,
        "persistence": 1.0,
        "discharge_mode": "corona",
        "trend_label": "steady",
        "flashover_warning": "关注",
        "escalation_index": 0.0,
        "arc_length_cm_max": 24.3,
        "i_eq_max": 11246.6,
        "trend_slopes": {
          "saturation_frames": 4.0,
          "arc_length_cm_max": 24.287,
          "arc_length_cm_mean": 21.052,
          "length_slope_cm_s": 9.868,
          "area_slope_cm2_s": 250.974,
          "log_intensity_slope_per_s": 0.713,
          "length_growth_ratio": 1.082,
          "area_growth_ratio": 0.987,
          "intensity_growth_ratio": 1.027,
          "blue_white_score_dn": 0.021
        },
        "reposition_plan": null
      },
      "mode_classifier": {
        "predicted_class": "corona",
        "predicted_trend": "steady",
        "warning_level": "关注",
        "escalation_index": 0.0,
        "features": {
          "source": "phys_point",
          "frames_observed": 12,
          "frame_count": 12,
          "modulation_r2": 0.6047918104532013,
          "legacy_modulation_r2": 0.6047918104532013,
          "log_modulation_r2": null,
          "L_phys_cm": {
            "mean": 21.05171560704615,
            "max": 24.286595899522172,
            "median": 21.638962444437603,
            "ratio": 1.0819165082293505,
            "slope": 9.867858705823487,
            "fitted_change": 0.167208333952815
          },
          "A_phys_cm2": {
            "mean": 224.04677361875005,
            "max": 301.5851757729383,
            "median": 240.04091314855674,
            "ratio": 0.9872693887224574,
            "slope": 250.9736993109119,
            "fitted_change": 0.38336668753789754
          },
          "I_eq": {
            "mean": 8166.531486254759,
            "max": 11246.613627247374,
            "median": 8211.695764691423,
            "ratio": 1.0266905722000514,
            "slope": 0.7127918903578023,
            "fitted_change": 0.2613570264645275
          },
          "aspect_ratio": {
            "mean": 1.2779200120796863,
            "max": 1.7295246761153051,
            "median": 1.232115322819785,
            "ratio": 1.0422670543038766,
            "slope": -0.27991225166431033,
            "fitted_change": -0.08329942041628646
          },
          "blue_white_contrast_dn": {
            "mean": 0.04778320842888206,
            "max": 0.22229327261447906,
            "median": 0.021365745458751917,
            "ratio": 1.796696315591695,
            "slope": 0.0351245206547901,
            "fitted_change": 0.6027868735785593
          },
          "blue_white_fraction": {
            "mean": 0.015449095078697218,
            "max": 0.09045226130653267,
            "median": 0.0,
            "ratio": 0.0,
            "slope": 0.0,
            "fitted_change": 0.0
          },
          "part_axis_alignment": {
            "mean": 0.5293572581823077,
            "max": 0.9998871368907534,
            "median": 0.5406464968193455,
            "ratio": 4.912714549539779,
            "slope": 1.6778395645201907,
            "fitted_change": 1.137911452202822
          },
          "median_depth_m": 17.704851150512695,
          "saturation_frames": 4,
          "arc_length_cm_max": 24.286595899522172,
          "arc_length_cm_mean": 21.05171560704615,
          "I_eq_max": 11246.613627247374,
          "I_eq_mean": 8166.531486254759,
          "length_slope_cm_s": 9.867858705823487,
          "area_slope_cm2_s": 250.9736993109119,
          "log_intensity_slope_per_s": 0.7127918903578023,
          "length_growth_ratio": 1.0819165082293505,
          "area_growth_ratio": 0.9872693887224574,
          "intensity_growth_ratio": 1.0266905722000514,
          "blue_white_score_dn": 0.021365745458751917,
          "phys_discharge_probability": 0.9867861410361825,
          "point_evidence": 6.414438552331279,
          "has_discharge_evidence": true,
          "daylight_score": 1.0
        }
      },
      "diagnosis_report": {
        "fault_type": "母线金具中度电晕放电",
        "risk_level": "一般",
        "risk_code": "minor",
        "health_score": 72,
        "summary_one_liner": "1号母线远侧金具中度电晕，等效电流16193.5，趋势平稳，需关注污闪风险",
        "physical_evidence": [
          "放电深度Z=17.71m，等效电流I_eq=16193.5，属中度电晕",
          "100Hz调制R²=0.6，锁相残差r_lock=4.24px，GLRT 2logLR=9683.4，放电信号显著",
          "演化斜率：长度斜率9.868cm/s，面积斜率250.974cm²/s，对数强度斜率0.713/s，趋势平稳",
          "最大电弧长度24.3cm，面积225cm²，长宽比1.25，蓝白评分0.021"
        ],
        "trend_assessment": "放电趋势平稳，但最大电弧长度24.3cm且强度增长比1.027，存在局部电场集中，污闪风险需关注。",
        "maintenance_actions": [
          "安排红外紫外联合精确测温，重点检查母线金具连接处电场分布",
          "结合停电计划清扫金具表面污秽，检查均压环及螺栓紧固情况",
          "加强污闪预警监测，缩短巡视周期，记录放电幅值变化"
        ],
        "robot_reposition_cmd": "当前置信度0.966且无遮挡，无需换位，自动留证归档。",
        "generator_meta": {
          "provider": "DeepSeek-V4.1-Flash (Non-Thinking)",
          "model": "deepseek-flash",
          "thinking": "disabled",
          "cached": true,
          "prompt_tokens": 687,
          "completion_tokens": 350,
          "total_tokens": 1037
        }
      },
      "frames": [
        {
          "frame": 0,
          "base": "assets/seq_0002/base_00.jpg",
          "phys": "assets/seq_0002/phys_00.jpg",
          "uv": "assets/seq_0002/uv_00.jpg",
          "depth": "assets/seq_0002/depth_00.jpg",
          "gt": "assets/seq_0002/gt_00.jpg"
        },
        {
          "frame": 1,
          "base": "assets/seq_0002/base_01.jpg",
          "phys": "assets/seq_0002/phys_01.jpg",
          "uv": "assets/seq_0002/uv_01.jpg",
          "depth": "assets/seq_0002/depth_01.jpg",
          "gt": "assets/seq_0002/gt_01.jpg"
        },
        {
          "frame": 2,
          "base": "assets/seq_0002/base_02.jpg",
          "phys": "assets/seq_0002/phys_02.jpg",
          "uv": "assets/seq_0002/uv_02.jpg",
          "depth": "assets/seq_0002/depth_02.jpg",
          "gt": "assets/seq_0002/gt_02.jpg"
        },
        {
          "frame": 3,
          "base": "assets/seq_0002/base_03.jpg",
          "phys": "assets/seq_0002/phys_03.jpg",
          "uv": "assets/seq_0002/uv_03.jpg",
          "depth": "assets/seq_0002/depth_03.jpg",
          "gt": "assets/seq_0002/gt_03.jpg"
        },
        {
          "frame": 4,
          "base": "assets/seq_0002/base_04.jpg",
          "phys": "assets/seq_0002/phys_04.jpg",
          "uv": "assets/seq_0002/uv_04.jpg",
          "depth": "assets/seq_0002/depth_04.jpg",
          "gt": "assets/seq_0002/gt_04.jpg"
        },
        {
          "frame": 5,
          "base": "assets/seq_0002/base_05.jpg",
          "phys": "assets/seq_0002/phys_05.jpg",
          "uv": "assets/seq_0002/uv_05.jpg",
          "depth": "assets/seq_0002/depth_05.jpg",
          "gt": "assets/seq_0002/gt_05.jpg"
        },
        {
          "frame": 6,
          "base": "assets/seq_0002/base_06.jpg",
          "phys": "assets/seq_0002/phys_06.jpg",
          "uv": "assets/seq_0002/uv_06.jpg",
          "depth": "assets/seq_0002/depth_06.jpg",
          "gt": "assets/seq_0002/gt_06.jpg"
        },
        {
          "frame": 7,
          "base": "assets/seq_0002/base_07.jpg",
          "phys": "assets/seq_0002/phys_07.jpg",
          "uv": "assets/seq_0002/uv_07.jpg",
          "depth": "assets/seq_0002/depth_07.jpg",
          "gt": "assets/seq_0002/gt_07.jpg"
        },
        {
          "frame": 8,
          "base": "assets/seq_0002/base_08.jpg",
          "phys": "assets/seq_0002/phys_08.jpg",
          "uv": "assets/seq_0002/uv_08.jpg",
          "depth": "assets/seq_0002/depth_08.jpg",
          "gt": "assets/seq_0002/gt_08.jpg"
        },
        {
          "frame": 9,
          "base": "assets/seq_0002/base_09.jpg",
          "phys": "assets/seq_0002/phys_09.jpg",
          "uv": "assets/seq_0002/uv_09.jpg",
          "depth": "assets/seq_0002/depth_09.jpg",
          "gt": "assets/seq_0002/gt_09.jpg"
        },
        {
          "frame": 10,
          "base": "assets/seq_0002/base_10.jpg",
          "phys": "assets/seq_0002/phys_10.jpg",
          "uv": "assets/seq_0002/uv_10.jpg",
          "depth": "assets/seq_0002/depth_10.jpg",
          "gt": "assets/seq_0002/gt_10.jpg"
        },
        {
          "frame": 11,
          "base": "assets/seq_0002/base_11.jpg",
          "phys": "assets/seq_0002/phys_11.jpg",
          "uv": "assets/seq_0002/uv_11.jpg",
          "depth": "assets/seq_0002/depth_11.jpg",
          "gt": "assets/seq_0002/gt_11.jpg"
        }
      ]
    },
    {
      "seq_id": "seq_0003",
      "group_tag": "hero",
      "title": "场景3：纯烈日铝母线与瓷瓶强反光（无真放电困难负样本）",
      "render_tier": "ultra_hd_1920x1080_128spp",
      "scenario_type": "pure_solar_glint_hard_negative",
      "is_night": false,
      "ambient_klux": 98.0,
      "snr_db": 0.0,
      "gain": 1.1,
      "baseline_m": 0.09,
      "fx": 1640.0,
      "fps": 30.0,
      "gt_event": null,
      "method_stats": {
        "Rodrigues2025_2DBoxNearest": {
          "inference_ms": 234.1,
          "counts": {
            "true": 0,
            "glint": 46,
            "occluded": 0,
            "accepted": 947,
            "abstained": 0,
            "true_detected": 0,
            "glint_false_positive": 18,
            "correct_part": 0,
            "correct_occluded": 0,
            "true_detected_before_abstention": 0,
            "glint_false_positive_before_abstention": 18,
            "unmatched_alarms": 929
          }
        },
        "SingleFrameDirectOverlay": {
          "inference_ms": 228.5,
          "counts": {
            "true": 0,
            "glint": 46,
            "occluded": 0,
            "accepted": 519,
            "abstained": 428,
            "true_detected": 0,
            "glint_false_positive": 14,
            "correct_part": 0,
            "correct_occluded": 0,
            "true_detected_before_abstention": 0,
            "glint_false_positive_before_abstention": 18,
            "unmatched_alarms": 505
          }
        },
        "OtsuMultiFrameAvg": {
          "inference_ms": 76.4,
          "counts": {
            "true": 0,
            "glint": 46,
            "occluded": 0,
            "accepted": 35,
            "abstained": 10,
            "true_detected": 0,
            "glint_false_positive": 6,
            "correct_part": 0,
            "correct_occluded": 0,
            "true_detected_before_abstention": 0,
            "glint_false_positive_before_abstention": 11,
            "unmatched_alarms": 29
          }
        },
        "PhysAttrib": {
          "inference_ms": 1954.2,
          "counts": {
            "true": 0,
            "glint": 46,
            "occluded": 0,
            "accepted": 0,
            "abstained": 0,
            "true_detected": 0,
            "glint_false_positive": 0,
            "correct_part": 0,
            "correct_occluded": 0,
            "true_detected_before_abstention": 0,
            "glint_false_positive_before_abstention": 0,
            "unmatched_alarms": 0
          }
        }
      },
      "top_phys_candidates": [
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.748,
          "glrt_2log_lr": 788.2,
          "persistence": 1.0,
          "lock_residual_px": 0.74,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.59,
          "reflection_prob": 0.748,
          "conformal_group": "clear",
          "depth_m": 8.92,
          "A_phys_cm2": 4.1,
          "L_phys_cm": 3.0,
          "I_eq": 58.2,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.965,
          "glrt_2log_lr": 176.8,
          "persistence": 0.42,
          "lock_residual_px": 6.57,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.965,
          "conformal_group": "clear",
          "depth_m": 9.04,
          "A_phys_cm2": 4.6,
          "L_phys_cm": 4.2,
          "I_eq": 184.5,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.978,
          "glrt_2log_lr": 445.7,
          "persistence": 0.33,
          "lock_residual_px": null,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.978,
          "conformal_group": "clear",
          "depth_m": 9.16,
          "A_phys_cm2": 3.4,
          "L_phys_cm": 2.2,
          "I_eq": 537.9,
          "severity": null,
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.99,
          "glrt_2log_lr": 1605.0,
          "persistence": 1.0,
          "lock_residual_px": 1.49,
          "modulation_r2": 0.06,
          "rgb_specular_score": 1.0,
          "reflection_prob": 0.99,
          "conformal_group": "clear",
          "depth_m": 8.8,
          "A_phys_cm2": 5.5,
          "L_phys_cm": 5.8,
          "I_eq": 477.6,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 1.0,
          "glrt_2log_lr": 43.7,
          "persistence": 0.58,
          "lock_residual_px": 5.97,
          "modulation_r2": 0.0,
          "rgb_specular_score": 1.0,
          "reflection_prob": 1.0,
          "conformal_group": "clear",
          "depth_m": 8.98,
          "A_phys_cm2": 2.7,
          "L_phys_cm": 3.3,
          "I_eq": 72.6,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 1.0,
          "glrt_2log_lr": 96.6,
          "persistence": 0.67,
          "lock_residual_px": 5.07,
          "modulation_r2": 0.0,
          "rgb_specular_score": 1.0,
          "reflection_prob": 1.0,
          "conformal_group": "clear",
          "depth_m": 9.0,
          "A_phys_cm2": 9.6,
          "L_phys_cm": 7.6,
          "I_eq": 239.9,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 1.0,
          "glrt_2log_lr": 63.5,
          "persistence": 0.67,
          "lock_residual_px": 2.46,
          "modulation_r2": 0.0,
          "rgb_specular_score": 1.0,
          "reflection_prob": 1.0,
          "conformal_group": "clear",
          "depth_m": 8.87,
          "A_phys_cm2": 4.4,
          "L_phys_cm": 4.6,
          "I_eq": 188.1,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 1.0,
          "glrt_2log_lr": 332.2,
          "persistence": 0.25,
          "lock_residual_px": null,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.41,
          "reflection_prob": 1.0,
          "conformal_group": "clear",
          "depth_m": 8.45,
          "A_phys_cm2": 4.0,
          "L_phys_cm": 2.5,
          "I_eq": 550.4,
          "severity": null,
          "reposition_plan": null
        }
      ],
      "telemetry": {
        "seq_id": "seq_0003",
        "has_discharge": false,
        "discharge_mode": "solar_glint",
        "trend_label": "none",
        "rejected_glint_candidates": 53,
        "fps": 30.0,
        "rgb_daylight": true
      },
      "mode_classifier": {
        "predicted_class": "solar_glint",
        "predicted_trend": "none",
        "warning_level": "正常",
        "escalation_index": 0.0,
        "features": {
          "source": "phys_point",
          "frames_observed": 12,
          "frame_count": 12,
          "modulation_r2": 0.0,
          "legacy_modulation_r2": 0.0,
          "log_modulation_r2": null,
          "L_phys_cm": {
            "mean": 15.758668693302818,
            "max": 16.01646889245855,
            "median": 15.694734892463984,
            "ratio": 1.0111328457376731,
            "slope": 0.34190954979379445,
            "fitted_change": 0.007987827496505704
          },
          "A_phys_cm2": {
            "mean": 51.79411351099147,
            "max": 53.40183232266007,
            "median": 51.89931522471262,
            "ratio": 0.9885958113618448,
            "slope": -0.12517720177171293,
            "fitted_change": -0.0008843721177739082
          },
          "I_eq": {
            "mean": 6423.230313379171,
            "max": 6547.870328965561,
            "median": 6451.474073549196,
            "ratio": 0.9920438822918798,
            "slope": -0.005543180586518239,
            "fitted_change": -0.002032499548390021
          },
          "aspect_ratio": {
            "mean": 3.6782430696298882,
            "max": 3.8186510299186813,
            "median": 3.7094460619380634,
            "ratio": 1.028134861867347,
            "slope": 0.32966876580533544,
            "fitted_change": 0.032586684222819316
          },
          "blue_white_contrast_dn": {
            "mean": 1.9496064484119415,
            "max": 2.1597952842712402,
            "median": 1.905832827091217,
            "ratio": 0.9283039973656166,
            "slope": -0.3779152035713196,
            "fitted_change": -0.07270779787524266
          },
          "blue_white_fraction": {
            "mean": 0.1735777693192837,
            "max": 0.22169811320754718,
            "median": 0.17878151260504202,
            "ratio": 1.0845712337570899,
            "slope": 0.027483146252616664,
            "fitted_change": 0.05636574766106574
          },
          "part_axis_alignment": {
            "mean": 0.9999937607883882,
            "max": 0.9999998348653015,
            "median": 0.9999945932997419,
            "ratio": 0.9999995656143943,
            "slope": 1.1976625798326703e-05,
            "fitted_change": 4.391453202657622e-06
          },
          "median_depth_m": 8.14603567123413,
          "saturation_frames": 12,
          "arc_length_cm_max": 16.01646889245855,
          "arc_length_cm_mean": 15.758668693302818,
          "I_eq_max": 6547.870328965561,
          "I_eq_mean": 6423.230313379171,
          "length_slope_cm_s": 0.34190954979379445,
          "area_slope_cm2_s": -0.12517720177171293,
          "log_intensity_slope_per_s": -0.005543180586518239,
          "length_growth_ratio": 1.0111328457376731,
          "area_growth_ratio": 0.9885958113618448,
          "intensity_growth_ratio": 0.9920438822918798,
          "blue_white_score_dn": 1.905832827091217,
          "phys_discharge_probability": 0.003397014602134152,
          "point_evidence": 0.0,
          "has_discharge_evidence": false,
          "daylight_score": 1.0
        }
      },
      "diagnosis_report": {
        "fault_type": "无放电（日光镜面反射干扰）",
        "risk_level": "正常",
        "risk_code": "normal",
        "health_score": 96,
        "summary_one_liner": "seq_0003未检出放电，53处候选均为日光镜面反射，设备运行正常",
        "physical_evidence": [
          "has_discharge=false，未检出任何放电信号",
          "discharge_mode=solar_glint，53处候选（rejected_glint_candidates=53）经共形判据全部拒识为日光镜面反射",
          "trend_label=none，无放电演化趋势，演化斜率为零",
          "fps=30.0、rgb_daylight=true，可见光通道在日光条件下成像正常，无紫外特征谱段证据"
        ],
        "trend_assessment": "当前无放电活动，趋势标签为none，无演化斜率可测；日光镜面反射干扰已由共形拒识机制有效剔除，不存在污闪风险预判依据。",
        "maintenance_actions": [
          "维持现有巡检周期，无需针对本帧发起专项处置",
          "将53处日光镜面反射候选样本归入干扰样本库，用于迭代优化共形拒识算法",
          "结合日落前后低太阳高度角时段复测，进一步验证镜面反射干扰抑制效果"
        ],
        "robot_reposition_cmd": "置信充分且无遮挡，无需换位；本帧自动留证归档，按原巡检路径继续执行。",
        "generator_meta": {
          "provider": "DeepSeek-V4.1-Flash (Non-Thinking)",
          "model": "deepseek-flash",
          "thinking": "disabled",
          "cached": true,
          "prompt_tokens": 395,
          "completion_tokens": 295,
          "total_tokens": 690
        }
      },
      "frames": [
        {
          "frame": 0,
          "base": "assets/seq_0003/base_00.jpg",
          "phys": "assets/seq_0003/phys_00.jpg",
          "uv": "assets/seq_0003/uv_00.jpg",
          "depth": "assets/seq_0003/depth_00.jpg",
          "gt": "assets/seq_0003/gt_00.jpg"
        },
        {
          "frame": 1,
          "base": "assets/seq_0003/base_01.jpg",
          "phys": "assets/seq_0003/phys_01.jpg",
          "uv": "assets/seq_0003/uv_01.jpg",
          "depth": "assets/seq_0003/depth_01.jpg",
          "gt": "assets/seq_0003/gt_01.jpg"
        },
        {
          "frame": 2,
          "base": "assets/seq_0003/base_02.jpg",
          "phys": "assets/seq_0003/phys_02.jpg",
          "uv": "assets/seq_0003/uv_02.jpg",
          "depth": "assets/seq_0003/depth_02.jpg",
          "gt": "assets/seq_0003/gt_02.jpg"
        },
        {
          "frame": 3,
          "base": "assets/seq_0003/base_03.jpg",
          "phys": "assets/seq_0003/phys_03.jpg",
          "uv": "assets/seq_0003/uv_03.jpg",
          "depth": "assets/seq_0003/depth_03.jpg",
          "gt": "assets/seq_0003/gt_03.jpg"
        },
        {
          "frame": 4,
          "base": "assets/seq_0003/base_04.jpg",
          "phys": "assets/seq_0003/phys_04.jpg",
          "uv": "assets/seq_0003/uv_04.jpg",
          "depth": "assets/seq_0003/depth_04.jpg",
          "gt": "assets/seq_0003/gt_04.jpg"
        },
        {
          "frame": 5,
          "base": "assets/seq_0003/base_05.jpg",
          "phys": "assets/seq_0003/phys_05.jpg",
          "uv": "assets/seq_0003/uv_05.jpg",
          "depth": "assets/seq_0003/depth_05.jpg",
          "gt": "assets/seq_0003/gt_05.jpg"
        },
        {
          "frame": 6,
          "base": "assets/seq_0003/base_06.jpg",
          "phys": "assets/seq_0003/phys_06.jpg",
          "uv": "assets/seq_0003/uv_06.jpg",
          "depth": "assets/seq_0003/depth_06.jpg",
          "gt": "assets/seq_0003/gt_06.jpg"
        },
        {
          "frame": 7,
          "base": "assets/seq_0003/base_07.jpg",
          "phys": "assets/seq_0003/phys_07.jpg",
          "uv": "assets/seq_0003/uv_07.jpg",
          "depth": "assets/seq_0003/depth_07.jpg",
          "gt": "assets/seq_0003/gt_07.jpg"
        },
        {
          "frame": 8,
          "base": "assets/seq_0003/base_08.jpg",
          "phys": "assets/seq_0003/phys_08.jpg",
          "uv": "assets/seq_0003/uv_08.jpg",
          "depth": "assets/seq_0003/depth_08.jpg",
          "gt": "assets/seq_0003/gt_08.jpg"
        },
        {
          "frame": 9,
          "base": "assets/seq_0003/base_09.jpg",
          "phys": "assets/seq_0003/phys_09.jpg",
          "uv": "assets/seq_0003/uv_09.jpg",
          "depth": "assets/seq_0003/depth_09.jpg",
          "gt": "assets/seq_0003/gt_09.jpg"
        },
        {
          "frame": 10,
          "base": "assets/seq_0003/base_10.jpg",
          "phys": "assets/seq_0003/phys_10.jpg",
          "uv": "assets/seq_0003/uv_10.jpg",
          "depth": "assets/seq_0003/depth_10.jpg",
          "gt": "assets/seq_0003/gt_10.jpg"
        },
        {
          "frame": 11,
          "base": "assets/seq_0003/base_11.jpg",
          "phys": "assets/seq_0003/phys_11.jpg",
          "uv": "assets/seq_0003/uv_11.jpg",
          "depth": "assets/seq_0003/depth_11.jpg",
          "gt": "assets/seq_0003/gt_11.jpg"
        }
      ]
    },
    {
      "seq_id": "seq_0004",
      "group_tag": "hero",
      "title": "场景4：夜间高杆投光灯双部件紧邻重叠（专考2D框误指）",
      "render_tier": "ultra_hd_1920x1080_128spp",
      "scenario_type": "night_adjacent_parts_ambiguous_2d",
      "is_night": true,
      "ambient_klux": 0.06,
      "snr_db": 5.2,
      "gain": 1.25,
      "baseline_m": 0.09,
      "fx": 1640.0,
      "fps": 30.0,
      "gt_event": {
        "target_instance_id": 2,
        "target_class": "insulator_string",
        "target_name": "Insulator_Rear_Host",
        "target_depth_m": 8.84,
        "mean_occlusion_ratio": 0.23,
        "discharge_type": "adjacent_overlap_corona",
        "trend_label": null,
        "arc_lengths_m": null
      },
      "method_stats": {
        "Rodrigues2025_2DBoxNearest": {
          "inference_ms": 84.0,
          "counts": {
            "true": 1,
            "glint": 0,
            "occluded": 0,
            "accepted": 3,
            "abstained": 0,
            "true_detected": 1,
            "glint_false_positive": 0,
            "correct_part": 0,
            "correct_occluded": 0,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 0,
            "unmatched_alarms": 2
          }
        },
        "SingleFrameDirectOverlay": {
          "inference_ms": 56.4,
          "counts": {
            "true": 1,
            "glint": 0,
            "occluded": 0,
            "accepted": 2,
            "abstained": 1,
            "true_detected": 1,
            "glint_false_positive": 0,
            "correct_part": 0,
            "correct_occluded": 0,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 0,
            "unmatched_alarms": 1
          }
        },
        "OtsuMultiFrameAvg": {
          "inference_ms": 566.0,
          "counts": {
            "true": 1,
            "glint": 0,
            "occluded": 0,
            "accepted": 1560,
            "abstained": 2896,
            "true_detected": 0,
            "glint_false_positive": 0,
            "correct_part": 0,
            "correct_occluded": 0,
            "true_detected_before_abstention": 0,
            "glint_false_positive_before_abstention": 0,
            "unmatched_alarms": 1560
          }
        },
        "PhysAttrib": {
          "inference_ms": 957.9,
          "counts": {
            "true": 1,
            "glint": 0,
            "occluded": 0,
            "accepted": 2,
            "abstained": 0,
            "true_detected": 1,
            "glint_false_positive": 0,
            "correct_part": 1,
            "correct_occluded": 0,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 0,
            "unmatched_alarms": 1
          }
        }
      },
      "top_phys_candidates": [
        {
          "is_true_discharge": true,
          "abstain": false,
          "pred_instance_id": 2,
          "part_name": "Insulator_Rear_Host",
          "confidence": 0.943,
          "glrt_2log_lr": 18044.5,
          "persistence": 1.0,
          "lock_residual_px": 4.72,
          "modulation_r2": 0.61,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.014,
          "conformal_group": "clear",
          "depth_m": 8.91,
          "A_phys_cm2": 18.9,
          "L_phys_cm": 11.8,
          "I_eq": 1739.7,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": true,
          "abstain": false,
          "pred_instance_id": 2,
          "part_name": "Insulator_Rear_Host",
          "confidence": 0.858,
          "glrt_2log_lr": 29320.4,
          "persistence": 1.0,
          "lock_residual_px": 1.56,
          "modulation_r2": 0.74,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.042,
          "conformal_group": "clear",
          "depth_m": 8.59,
          "A_phys_cm2": 28.2,
          "L_phys_cm": 7.4,
          "I_eq": 2944.5,
          "severity": "轻度电晕",
          "reposition_plan": null
        }
      ],
      "telemetry": {
        "seq_id": "seq_0004",
        "has_discharge": true,
        "part_name": "#2 Insulator_Rear_Host",
        "part_class": "insulator_string",
        "confidence": 0.943,
        "conformal_group": "clear",
        "conformal_abstain": false,
        "conformal_candidate_names": [
          "#2 insulator_string (94%)",
          "#1 arrester (2%)"
        ],
        "est_depth_m": 8.91,
        "area_px": 64.0,
        "area_phys_cm2": 18.9,
        "major_axis_cm": 11.8,
        "aspect_ratio": 3.14,
        "i_eq": 1739.7,
        "severity_tier": "轻度电晕",
        "modulation_r2": 0.61,
        "lock_residual_px": 4.72,
        "glrt_2log_lr": 18044.5,
        "persistence": 1.0,
        "discharge_mode": "corona",
        "trend_label": "steady",
        "flashover_warning": "关注",
        "escalation_index": 0.0,
        "arc_length_cm_max": 12.4,
        "i_eq_max": 1934.8,
        "trend_slopes": {
          "saturation_frames": 0.0,
          "arc_length_cm_max": 12.352,
          "arc_length_cm_mean": 9.351,
          "length_slope_cm_s": 4.665,
          "area_slope_cm2_s": 35.559,
          "log_intensity_slope_per_s": -0.247,
          "length_growth_ratio": 1.161,
          "area_growth_ratio": 1.38,
          "intensity_growth_ratio": 0.965,
          "blue_white_score_dn": 0.037
        },
        "reposition_plan": null
      },
      "mode_classifier": {
        "predicted_class": "corona",
        "predicted_trend": "steady",
        "warning_level": "关注",
        "escalation_index": 0.0,
        "features": {
          "source": "phys_point",
          "frames_observed": 12,
          "frame_count": 12,
          "modulation_r2": 0.7390722462228295,
          "legacy_modulation_r2": 0.7390722462228295,
          "log_modulation_r2": null,
          "L_phys_cm": {
            "mean": 9.351376436118024,
            "max": 12.35201986983882,
            "median": 9.46001708173448,
            "ratio": 1.1611142036428386,
            "slope": 4.664915771243064,
            "fitted_change": 0.18081036232218353
          },
          "A_phys_cm2": {
            "mean": 37.07409174931778,
            "max": 54.64456510669761,
            "median": 35.38015642697839,
            "ratio": 1.3804261422820963,
            "slope": 35.5586777624449,
            "fitted_change": 0.36851679480670146
          },
          "I_eq": {
            "mean": 1153.3206555015477,
            "max": 1934.7568098174493,
            "median": 1101.9322565589744,
            "ratio": 0.9650496914467743,
            "slope": -0.24665581113818813,
            "fitted_change": -0.0904404640840023
          },
          "aspect_ratio": {
            "mean": 1.4622993231875663,
            "max": 1.945757705989239,
            "median": 1.3283419759642685,
            "ratio": 0.8033325940396578,
            "slope": -0.9747430511690338,
            "fitted_change": -0.269061575931302
          },
          "blue_white_contrast_dn": {
            "mean": 0.05727760951655606,
            "max": 0.14990191161632538,
            "median": 0.036555519327521324,
            "ratio": 0.5516460619144461,
            "slope": -0.03532437700778246,
            "fitted_change": -0.35431781049186023
          },
          "blue_white_fraction": {
            "mean": 0.0034187445850857056,
            "max": 0.012345679012345678,
            "median": 0.0,
            "ratio": 0.0,
            "slope": 0.0,
            "fitted_change": 0.0
          },
          "part_axis_alignment": {
            "mean": 0.34246602603009774,
            "max": 0.911884701186041,
            "median": 0.37494603728055964,
            "ratio": 1.1096550901641602,
            "slope": -0.014962284456078927,
            "fitted_change": -0.014631894784165489
          },
          "median_depth_m": 8.58781385421753,
          "saturation_frames": 0,
          "arc_length_cm_max": 12.35201986983882,
          "arc_length_cm_mean": 9.351376436118024,
          "I_eq_max": 1934.7568098174493,
          "I_eq_mean": 1153.3206555015477,
          "length_slope_cm_s": 4.664915771243064,
          "area_slope_cm2_s": 35.5586777624449,
          "log_intensity_slope_per_s": -0.24665581113818813,
          "length_growth_ratio": 1.1611142036428386,
          "area_growth_ratio": 1.3804261422820963,
          "intensity_growth_ratio": 0.9650496914467743,
          "blue_white_score_dn": 0.036555519327521324,
          "phys_discharge_probability": 0.9581534625592134,
          "point_evidence": 6.256675810270344,
          "has_discharge_evidence": true,
          "daylight_score": 0.0
        }
      },
      "diagnosis_report": {
        "fault_type": "绝缘子串轻度电晕放电",
        "risk_level": "一般",
        "risk_code": "minor",
        "health_score": 78,
        "summary_one_liner": "#2绝缘子串后侧检出轻度电晕，等效电流1739.7，趋势平稳，需关注污闪风险",
        "physical_evidence": [
          "放电深度Z=8.91m，物理面积A_phys=18.9cm²，长轴11.8cm，长宽比3.14，符合绝缘子串表面电晕特征",
          "等效电流I_eq=1739.7（峰值1934.8），100Hz调制R²=0.61，GLRT统计量18044.5，放电持续度1.0，判定为稳定电晕",
          "锁相残差r_lock=4.72px，共形组clear且无拒识，置信度94.3%，排除避雷器干扰",
          "演化斜率：弧长增长4.665cm/s，面积增长35.559cm²/s，强度斜率-0.247/s，长度增长比1.161，面积增长比1.38，强度增长比0.965，趋势标签steady"
        ],
        "trend_assessment": "当前放电处于轻度电晕阶段，趋势平稳，但面积与弧长呈正增长，且闪络预警为“关注”，在污秽或潮湿环境下存在污闪风险升级可能。",
        "maintenance_actions": [
          "加强紫外双光巡检频次，重点监测放电面积与弧长增长趋势，并记录环境湿度与污秽等级",
          "安排停电或带电清扫绝缘子表面污秽，检查是否存在破损或零值绝缘子",
          "结合在线监测数据，评估是否需要喷涂RTV防污闪涂料"
        ],
        "robot_reposition_cmd": "当前置信充分且无遮挡，无需换位，自动留证归档。",
        "generator_meta": {
          "provider": "DeepSeek-V4.1-Flash (Non-Thinking)",
          "model": "deepseek-flash",
          "thinking": "disabled",
          "cached": true,
          "prompt_tokens": 693,
          "completion_tokens": 426,
          "total_tokens": 1119
        }
      },
      "frames": [
        {
          "frame": 0,
          "base": "assets/seq_0004/base_00.jpg",
          "phys": "assets/seq_0004/phys_00.jpg",
          "uv": "assets/seq_0004/uv_00.jpg",
          "depth": "assets/seq_0004/depth_00.jpg",
          "gt": "assets/seq_0004/gt_00.jpg"
        },
        {
          "frame": 1,
          "base": "assets/seq_0004/base_01.jpg",
          "phys": "assets/seq_0004/phys_01.jpg",
          "uv": "assets/seq_0004/uv_01.jpg",
          "depth": "assets/seq_0004/depth_01.jpg",
          "gt": "assets/seq_0004/gt_01.jpg"
        },
        {
          "frame": 2,
          "base": "assets/seq_0004/base_02.jpg",
          "phys": "assets/seq_0004/phys_02.jpg",
          "uv": "assets/seq_0004/uv_02.jpg",
          "depth": "assets/seq_0004/depth_02.jpg",
          "gt": "assets/seq_0004/gt_02.jpg"
        },
        {
          "frame": 3,
          "base": "assets/seq_0004/base_03.jpg",
          "phys": "assets/seq_0004/phys_03.jpg",
          "uv": "assets/seq_0004/uv_03.jpg",
          "depth": "assets/seq_0004/depth_03.jpg",
          "gt": "assets/seq_0004/gt_03.jpg"
        },
        {
          "frame": 4,
          "base": "assets/seq_0004/base_04.jpg",
          "phys": "assets/seq_0004/phys_04.jpg",
          "uv": "assets/seq_0004/uv_04.jpg",
          "depth": "assets/seq_0004/depth_04.jpg",
          "gt": "assets/seq_0004/gt_04.jpg"
        },
        {
          "frame": 5,
          "base": "assets/seq_0004/base_05.jpg",
          "phys": "assets/seq_0004/phys_05.jpg",
          "uv": "assets/seq_0004/uv_05.jpg",
          "depth": "assets/seq_0004/depth_05.jpg",
          "gt": "assets/seq_0004/gt_05.jpg"
        },
        {
          "frame": 6,
          "base": "assets/seq_0004/base_06.jpg",
          "phys": "assets/seq_0004/phys_06.jpg",
          "uv": "assets/seq_0004/uv_06.jpg",
          "depth": "assets/seq_0004/depth_06.jpg",
          "gt": "assets/seq_0004/gt_06.jpg"
        },
        {
          "frame": 7,
          "base": "assets/seq_0004/base_07.jpg",
          "phys": "assets/seq_0004/phys_07.jpg",
          "uv": "assets/seq_0004/uv_07.jpg",
          "depth": "assets/seq_0004/depth_07.jpg",
          "gt": "assets/seq_0004/gt_07.jpg"
        },
        {
          "frame": 8,
          "base": "assets/seq_0004/base_08.jpg",
          "phys": "assets/seq_0004/phys_08.jpg",
          "uv": "assets/seq_0004/uv_08.jpg",
          "depth": "assets/seq_0004/depth_08.jpg",
          "gt": "assets/seq_0004/gt_08.jpg"
        },
        {
          "frame": 9,
          "base": "assets/seq_0004/base_09.jpg",
          "phys": "assets/seq_0004/phys_09.jpg",
          "uv": "assets/seq_0004/uv_09.jpg",
          "depth": "assets/seq_0004/depth_09.jpg",
          "gt": "assets/seq_0004/gt_09.jpg"
        },
        {
          "frame": 10,
          "base": "assets/seq_0004/base_10.jpg",
          "phys": "assets/seq_0004/phys_10.jpg",
          "uv": "assets/seq_0004/uv_10.jpg",
          "depth": "assets/seq_0004/depth_10.jpg",
          "gt": "assets/seq_0004/gt_10.jpg"
        },
        {
          "frame": 11,
          "base": "assets/seq_0004/base_11.jpg",
          "phys": "assets/seq_0004/phys_11.jpg",
          "uv": "assets/seq_0004/uv_11.jpg",
          "depth": "assets/seq_0004/depth_11.jpg",
          "gt": "assets/seq_0004/gt_11.jpg"
        }
      ]
    },
    {
      "seq_id": "seq_0029",
      "group_tag": "discharge_mode",
      "title": "扩展场景5：白天220kV绝缘子沿面稳定爬电电弧（可见蓝白弧光+拉长通道）",
      "render_tier": "ultra_hd_1280x720_64spp",
      "scenario_type": "surface_arc_steady_day",
      "is_night": false,
      "ambient_klux": 78.0,
      "snr_db": 9.2,
      "gain": 1.0,
      "baseline_m": 0.09,
      "fx": 1093.3333333333333,
      "fps": 30.0,
      "gt_event": {
        "target_instance_id": 2,
        "target_class": "insulator_string",
        "target_name": "Insulator_Arc_Host",
        "target_depth_m": 8.38,
        "mean_occlusion_ratio": 0.0,
        "discharge_type": "surface_arc",
        "trend_label": "steady",
        "arc_lengths_m": [
          0.5212,
          0.5736,
          0.548,
          0.5471,
          0.5509,
          0.562,
          0.6208,
          0.6313,
          0.5758,
          0.5965,
          0.6398,
          0.597
        ]
      },
      "method_stats": {
        "Rodrigues2025_2DBoxNearest": {
          "inference_ms": 173.8,
          "counts": {
            "true": 1,
            "glint": 60,
            "occluded": 0,
            "accepted": 144,
            "abstained": 0,
            "true_detected": 1,
            "glint_false_positive": 4,
            "correct_part": 1,
            "correct_occluded": 0,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 4,
            "unmatched_alarms": 139
          }
        },
        "SingleFrameDirectOverlay": {
          "inference_ms": 143.2,
          "counts": {
            "true": 1,
            "glint": 60,
            "occluded": 0,
            "accepted": 102,
            "abstained": 42,
            "true_detected": 1,
            "glint_false_positive": 3,
            "correct_part": 1,
            "correct_occluded": 0,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 4,
            "unmatched_alarms": 98
          }
        },
        "OtsuMultiFrameAvg": {
          "inference_ms": 1059.1,
          "counts": {
            "true": 1,
            "glint": 60,
            "occluded": 0,
            "accepted": 1538,
            "abstained": 1878,
            "true_detected": 0,
            "glint_false_positive": 34,
            "correct_part": 0,
            "correct_occluded": 0,
            "true_detected_before_abstention": 0,
            "glint_false_positive_before_abstention": 47,
            "unmatched_alarms": 1504
          }
        },
        "PhysAttrib": {
          "inference_ms": 3695.1,
          "counts": {
            "true": 1,
            "glint": 60,
            "occluded": 0,
            "accepted": 4,
            "abstained": 0,
            "true_detected": 1,
            "glint_false_positive": 0,
            "correct_part": 1,
            "correct_occluded": 0,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 0,
            "unmatched_alarms": 3
          }
        }
      },
      "top_phys_candidates": [
        {
          "is_true_discharge": true,
          "abstain": false,
          "pred_instance_id": 2,
          "part_name": "Insulator_Arc_Host",
          "confidence": 0.927,
          "glrt_2log_lr": 15041.3,
          "persistence": 1.0,
          "lock_residual_px": 5.28,
          "modulation_r2": 0.85,
          "rgb_specular_score": 1.0,
          "reflection_prob": 0.025,
          "conformal_group": "clear",
          "depth_m": 8.39,
          "A_phys_cm2": 94.7,
          "L_phys_cm": 24.1,
          "I_eq": 5753.1,
          "severity": "中度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": true,
          "abstain": false,
          "pred_instance_id": 2,
          "part_name": "Insulator_Arc_Host",
          "confidence": 0.91,
          "glrt_2log_lr": 14092.8,
          "persistence": 1.0,
          "lock_residual_px": 6.4,
          "modulation_r2": 0.76,
          "rgb_specular_score": 1.0,
          "reflection_prob": 0.033,
          "conformal_group": "clear",
          "depth_m": 8.3,
          "A_phys_cm2": 112.5,
          "L_phys_cm": 22.7,
          "I_eq": 6091.1,
          "severity": "中度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": true,
          "abstain": false,
          "pred_instance_id": 2,
          "part_name": "Insulator_Arc_Host",
          "confidence": 0.907,
          "glrt_2log_lr": 16701.9,
          "persistence": 1.0,
          "lock_residual_px": 5.23,
          "modulation_r2": 0.9,
          "rgb_specular_score": 1.0,
          "reflection_prob": 0.031,
          "conformal_group": "clear",
          "depth_m": 8.26,
          "A_phys_cm2": 64.4,
          "L_phys_cm": 16.7,
          "I_eq": 5284.9,
          "severity": "中度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": true,
          "abstain": false,
          "pred_instance_id": 4,
          "part_name": "Bushing_ArcBay",
          "confidence": 0.605,
          "glrt_2log_lr": 657.8,
          "persistence": 1.0,
          "lock_residual_px": 2.79,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.33,
          "reflection_prob": 0.383,
          "conformal_group": "clear",
          "depth_m": 9.34,
          "A_phys_cm2": 5.8,
          "L_phys_cm": 3.1,
          "I_eq": 522.1,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.923,
          "glrt_2log_lr": 1674.5,
          "persistence": 0.5,
          "lock_residual_px": 7.65,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.923,
          "conformal_group": "clear",
          "depth_m": 8.98,
          "A_phys_cm2": 14.2,
          "L_phys_cm": 4.3,
          "I_eq": 2261.2,
          "severity": null,
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.972,
          "glrt_2log_lr": 2449.2,
          "persistence": 0.42,
          "lock_residual_px": 4.92,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.01,
          "reflection_prob": 0.972,
          "conformal_group": "clear",
          "depth_m": 8.98,
          "A_phys_cm2": 12.1,
          "L_phys_cm": 4.2,
          "I_eq": 2132.2,
          "severity": null,
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.975,
          "glrt_2log_lr": 589.0,
          "persistence": 0.42,
          "lock_residual_px": 13.83,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.975,
          "conformal_group": "clear",
          "depth_m": 9.42,
          "A_phys_cm2": 6.7,
          "L_phys_cm": 3.0,
          "I_eq": 1153.3,
          "severity": null,
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 1.0,
          "glrt_2log_lr": 9365.3,
          "persistence": 0.5,
          "lock_residual_px": 2.72,
          "modulation_r2": 0.0,
          "rgb_specular_score": 1.0,
          "reflection_prob": 1.0,
          "conformal_group": "clear",
          "depth_m": 7.73,
          "A_phys_cm2": 21.5,
          "L_phys_cm": 9.2,
          "I_eq": 2736.8,
          "severity": null,
          "reposition_plan": null
        }
      ],
      "telemetry": {
        "seq_id": "seq_0029",
        "has_discharge": true,
        "part_name": "#2 Insulator_Arc_Host",
        "part_class": "insulator_string",
        "confidence": 0.967,
        "conformal_group": "clear",
        "conformal_abstain": false,
        "conformal_candidate_names": [
          "#2 insulator_string (95%)"
        ],
        "est_depth_m": 8.31,
        "area_px": null,
        "area_phys_cm2": 708.5,
        "major_axis_cm": 82.5,
        "aspect_ratio": 3.81,
        "i_eq": 23541.9,
        "severity_tier": "强放电隐患",
        "modulation_r2": 0.76,
        "lock_residual_px": 5.28,
        "glrt_2log_lr": 15041.3,
        "persistence": 1.0,
        "discharge_mode": "surface_arc",
        "trend_label": "steady",
        "flashover_warning": "严重",
        "escalation_index": 0.22,
        "arc_length_cm_max": 82.5,
        "i_eq_max": 29678.2,
        "trend_slopes": {
          "saturation_frames": 0.0,
          "arc_length_cm_max": 82.506,
          "arc_length_cm_mean": 70.869,
          "length_slope_cm_s": 25.413,
          "area_slope_cm2_s": 417.031,
          "log_intensity_slope_per_s": 0.622,
          "length_growth_ratio": 1.093,
          "area_growth_ratio": 1.142,
          "intensity_growth_ratio": 1.263,
          "blue_white_score_dn": 2.7
        },
        "reposition_plan": null
      },
      "mode_classifier": {
        "predicted_class": "surface_arc",
        "predicted_trend": "steady",
        "warning_level": "严重",
        "escalation_index": 0.21583402315696182,
        "features": {
          "source": "uv_footprint",
          "frames_observed": 12,
          "frame_count": 12,
          "modulation_r2": 0.7561088382124672,
          "legacy_modulation_r2": 0.7561088382124672,
          "log_modulation_r2": 0.4929672211590891,
          "L_phys_cm": {
            "mean": 70.86941526358306,
            "max": 82.50613295852187,
            "median": 70.51344103886456,
            "ratio": 1.0929978665627702,
            "slope": 25.413446303592657,
            "fitted_change": 0.13214875784483043
          },
          "A_phys_cm2": {
            "mean": 716.7785500856244,
            "max": 867.4005336045487,
            "median": 708.468076974884,
            "ratio": 1.142460625499707,
            "slope": 417.03140545026906,
            "fitted_change": 0.21583402315696182
          },
          "I_eq": {
            "mean": 22720.219314139078,
            "max": 29678.217904762798,
            "median": 23541.935426078846,
            "ratio": 1.2631511974788032,
            "slope": 0.6218405342349174,
            "fitted_change": 0.22800819588613636
          },
          "aspect_ratio": {
            "mean": 3.8253136847178624,
            "max": 5.035995512073157,
            "median": 3.8085280235283254,
            "ratio": 0.9888898949895807,
            "slope": 1.2966580368115674,
            "fitted_change": 0.12483596739398006
          },
          "blue_white_contrast_dn": {
            "mean": 2.6629390319188437,
            "max": 2.968104124069214,
            "median": 2.7003928422927856,
            "ratio": 0.9977560129357697,
            "slope": -0.33024027943611145,
            "fitted_change": -0.04484092112949644
          },
          "blue_white_fraction": {
            "mean": 0.18248409915499217,
            "max": 0.20118845500848898,
            "median": 0.18482022674408782,
            "ratio": 0.9527514550402186,
            "slope": -0.06727085438086951,
            "fitted_change": -0.1334593100234966
          },
          "part_axis_alignment": {
            "mean": 0.9912505221485354,
            "max": 0.9978564715030387,
            "median": 0.9942032160401006,
            "ratio": 0.9984043720399944,
            "slope": -0.0018865981171743004,
            "fitted_change": -0.0006957859638788461
          },
          "median_depth_m": 8.314115524291992,
          "saturation_frames": 0,
          "arc_length_cm_max": 82.50613295852187,
          "arc_length_cm_mean": 70.86941526358306,
          "I_eq_max": 29678.217904762798,
          "I_eq_mean": 22720.219314139078,
          "length_slope_cm_s": 25.413446303592657,
          "area_slope_cm2_s": 417.03140545026906,
          "log_intensity_slope_per_s": 0.6218405342349174,
          "length_growth_ratio": 1.0929978665627702,
          "area_growth_ratio": 1.142460625499707,
          "intensity_growth_ratio": 1.2631511974788032,
          "blue_white_score_dn": 2.7003928422927856,
          "phys_discharge_probability": 0.9665277146607942,
          "daylight_score": 1.0
        }
      },
      "diagnosis_report": {
        "fault_type": "绝缘子串表面电弧放电",
        "risk_level": "严重",
        "risk_code": "major",
        "health_score": 35,
        "summary_one_liner": "#2绝缘子串强放电隐患，等效辐射强度23541.9，放电长度82.5cm，污闪风险严重",
        "physical_evidence": [
          "距离-增益修正等效紫外辐射强度I_eq=23541.9 DN·m²，峰值达29678.2，属强放电量级",
          "放电通道物理长度arc_length_cm_max=82.5 cm，物理放电面积A_phys=708.5 cm²，呈长间隙表面电弧特征",
          "100Hz交流全波调制拟合度R²=0.76，多帧刚体锁定残差lock_residual_px=5.28 px，满足放电信号置信判据",
          "演化斜率：长度增长25.413 cm/s，面积增长417.031 cm²/s，对数强度增长0.622/s，增长比均大于1，放电呈持续增强趋势"
        ],
        "trend_assessment": "放电长度、面积及强度均呈正向增长，趋势标签为steady但增长比>1，结合flashover_warning=严重，污闪风险高，需立即干预。",
        "maintenance_actions": [
          "立即安排停电检修，对#2绝缘子串进行清扫、擦拭或更换，检查表面污秽及破损情况",
          "检修前加强紫外双光在线监测，缩短巡检周期，并评估污闪风险，必要时申请转移负荷",
          "结合停电开展绝缘子串憎水性及零值检测，对同批次绝缘子进行抽检"
        ],
        "robot_reposition_cmd": "当前置信充分且无遮挡，无需换位，自动留证归档；建议机器人保持原位持续监测，并每5分钟复拍一次记录放电演化。",
        "generator_meta": {
          "provider": "DeepSeek-V4.1-Flash (Non-Thinking)",
          "model": "deepseek-flash",
          "thinking": "disabled",
          "cached": false,
          "prompt_tokens": 795,
          "completion_tokens": 420,
          "total_tokens": 1215
        }
      },
      "frames": [
        {
          "frame": 0,
          "base": "assets/seq_0029/base_00.jpg",
          "phys": "assets/seq_0029/phys_00.jpg",
          "uv": "assets/seq_0029/uv_00.jpg",
          "depth": "assets/seq_0029/depth_00.jpg",
          "gt": "assets/seq_0029/gt_00.jpg"
        },
        {
          "frame": 1,
          "base": "assets/seq_0029/base_01.jpg",
          "phys": "assets/seq_0029/phys_01.jpg",
          "uv": "assets/seq_0029/uv_01.jpg",
          "depth": "assets/seq_0029/depth_01.jpg",
          "gt": "assets/seq_0029/gt_01.jpg"
        },
        {
          "frame": 2,
          "base": "assets/seq_0029/base_02.jpg",
          "phys": "assets/seq_0029/phys_02.jpg",
          "uv": "assets/seq_0029/uv_02.jpg",
          "depth": "assets/seq_0029/depth_02.jpg",
          "gt": "assets/seq_0029/gt_02.jpg"
        },
        {
          "frame": 3,
          "base": "assets/seq_0029/base_03.jpg",
          "phys": "assets/seq_0029/phys_03.jpg",
          "uv": "assets/seq_0029/uv_03.jpg",
          "depth": "assets/seq_0029/depth_03.jpg",
          "gt": "assets/seq_0029/gt_03.jpg"
        },
        {
          "frame": 4,
          "base": "assets/seq_0029/base_04.jpg",
          "phys": "assets/seq_0029/phys_04.jpg",
          "uv": "assets/seq_0029/uv_04.jpg",
          "depth": "assets/seq_0029/depth_04.jpg",
          "gt": "assets/seq_0029/gt_04.jpg"
        },
        {
          "frame": 5,
          "base": "assets/seq_0029/base_05.jpg",
          "phys": "assets/seq_0029/phys_05.jpg",
          "uv": "assets/seq_0029/uv_05.jpg",
          "depth": "assets/seq_0029/depth_05.jpg",
          "gt": "assets/seq_0029/gt_05.jpg"
        },
        {
          "frame": 6,
          "base": "assets/seq_0029/base_06.jpg",
          "phys": "assets/seq_0029/phys_06.jpg",
          "uv": "assets/seq_0029/uv_06.jpg",
          "depth": "assets/seq_0029/depth_06.jpg",
          "gt": "assets/seq_0029/gt_06.jpg"
        },
        {
          "frame": 7,
          "base": "assets/seq_0029/base_07.jpg",
          "phys": "assets/seq_0029/phys_07.jpg",
          "uv": "assets/seq_0029/uv_07.jpg",
          "depth": "assets/seq_0029/depth_07.jpg",
          "gt": "assets/seq_0029/gt_07.jpg"
        },
        {
          "frame": 8,
          "base": "assets/seq_0029/base_08.jpg",
          "phys": "assets/seq_0029/phys_08.jpg",
          "uv": "assets/seq_0029/uv_08.jpg",
          "depth": "assets/seq_0029/depth_08.jpg",
          "gt": "assets/seq_0029/gt_08.jpg"
        },
        {
          "frame": 9,
          "base": "assets/seq_0029/base_09.jpg",
          "phys": "assets/seq_0029/phys_09.jpg",
          "uv": "assets/seq_0029/uv_09.jpg",
          "depth": "assets/seq_0029/depth_09.jpg",
          "gt": "assets/seq_0029/gt_09.jpg"
        },
        {
          "frame": 10,
          "base": "assets/seq_0029/base_10.jpg",
          "phys": "assets/seq_0029/phys_10.jpg",
          "uv": "assets/seq_0029/uv_10.jpg",
          "depth": "assets/seq_0029/depth_10.jpg",
          "gt": "assets/seq_0029/gt_10.jpg"
        },
        {
          "frame": 11,
          "base": "assets/seq_0029/base_11.jpg",
          "phys": "assets/seq_0029/phys_11.jpg",
          "uv": "assets/seq_0029/uv_11.jpg",
          "depth": "assets/seq_0029/depth_11.jpg",
          "gt": "assets/seq_0029/gt_11.jpg"
        }
      ]
    },
    {
      "seq_id": "seq_0030",
      "group_tag": "discharge_mode",
      "title": "扩展场景6：白天污闪沿面电弧快速爬升恶化（面积与延伸长度单调跃升）",
      "render_tier": "ultra_hd_1280x720_64spp",
      "scenario_type": "flashover_escalation_day",
      "is_night": false,
      "ambient_klux": 72.0,
      "snr_db": 10.5,
      "gain": 1.0,
      "baseline_m": 0.09,
      "fx": 1093.3333333333333,
      "fps": 30.0,
      "gt_event": {
        "target_instance_id": 2,
        "target_class": "insulator_string",
        "target_name": "Insulator_Arc_Host",
        "target_depth_m": 8.28,
        "mean_occlusion_ratio": 0.0,
        "discharge_type": "flashover_escalation",
        "trend_label": "escalating",
        "arc_lengths_m": [
          0.24,
          0.3187,
          0.4146,
          0.5183,
          0.6274,
          0.7408,
          0.8576,
          0.9774,
          1.0998,
          1.2245,
          1.3513,
          1.48
        ]
      },
      "method_stats": {
        "Rodrigues2025_2DBoxNearest": {
          "inference_ms": 161.8,
          "counts": {
            "true": 1,
            "glint": 35,
            "occluded": 0,
            "accepted": 100,
            "abstained": 0,
            "true_detected": 1,
            "glint_false_positive": 6,
            "correct_part": 1,
            "correct_occluded": 0,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 6,
            "unmatched_alarms": 93
          }
        },
        "SingleFrameDirectOverlay": {
          "inference_ms": 131.6,
          "counts": {
            "true": 1,
            "glint": 35,
            "occluded": 0,
            "accepted": 72,
            "abstained": 28,
            "true_detected": 1,
            "glint_false_positive": 3,
            "correct_part": 1,
            "correct_occluded": 0,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 6,
            "unmatched_alarms": 68
          }
        },
        "OtsuMultiFrameAvg": {
          "inference_ms": 70.4,
          "counts": {
            "true": 1,
            "glint": 35,
            "occluded": 0,
            "accepted": 30,
            "abstained": 4,
            "true_detected": 1,
            "glint_false_positive": 7,
            "correct_part": 1,
            "correct_occluded": 0,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 11,
            "unmatched_alarms": 22
          }
        },
        "PhysAttrib": {
          "inference_ms": 3516.3,
          "counts": {
            "true": 1,
            "glint": 35,
            "occluded": 0,
            "accepted": 1,
            "abstained": 1,
            "true_detected": 0,
            "glint_false_positive": 0,
            "correct_part": 0,
            "correct_occluded": 0,
            "true_detected_before_abstention": 0,
            "glint_false_positive_before_abstention": 0,
            "unmatched_alarms": 1
          }
        }
      },
      "top_phys_candidates": [
        {
          "is_true_discharge": true,
          "abstain": false,
          "pred_instance_id": 11,
          "part_name": "Gantry_ArcBay",
          "confidence": 0.843,
          "glrt_2log_lr": 1578.4,
          "persistence": 1.0,
          "lock_residual_px": 2.69,
          "modulation_r2": 0.54,
          "rgb_specular_score": 1.0,
          "reflection_prob": 0.054,
          "conformal_group": "clear",
          "depth_m": 9.17,
          "A_phys_cm2": 49.9,
          "L_phys_cm": 21.0,
          "I_eq": 1660.9,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.715,
          "glrt_2log_lr": 157.2,
          "persistence": 0.92,
          "lock_residual_px": 1.34,
          "modulation_r2": 0.17,
          "rgb_specular_score": 0.72,
          "reflection_prob": 0.715,
          "conformal_group": "clear",
          "depth_m": 7.61,
          "A_phys_cm2": 3.9,
          "L_phys_cm": 2.9,
          "I_eq": 110.6,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.932,
          "glrt_2log_lr": 310.0,
          "persistence": 1.0,
          "lock_residual_px": 11.81,
          "modulation_r2": 0.28,
          "rgb_specular_score": 1.0,
          "reflection_prob": 0.932,
          "conformal_group": "clear",
          "depth_m": 8.76,
          "A_phys_cm2": 42.3,
          "L_phys_cm": 19.9,
          "I_eq": 329.1,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.954,
          "glrt_2log_lr": 608.6,
          "persistence": 0.33,
          "lock_residual_px": 1.26,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.954,
          "conformal_group": "clear",
          "depth_m": 8.51,
          "A_phys_cm2": 4.8,
          "L_phys_cm": 2.8,
          "I_eq": 345.1,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.978,
          "glrt_2log_lr": 1444.2,
          "persistence": 0.33,
          "lock_residual_px": null,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.978,
          "conformal_group": "clear",
          "depth_m": 8.62,
          "A_phys_cm2": 16.2,
          "L_phys_cm": 5.0,
          "I_eq": 2160.0,
          "severity": null,
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.982,
          "glrt_2log_lr": 921.2,
          "persistence": 0.33,
          "lock_residual_px": null,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.01,
          "reflection_prob": 0.982,
          "conformal_group": "clear",
          "depth_m": 8.83,
          "A_phys_cm2": 6.5,
          "L_phys_cm": 3.7,
          "I_eq": 835.2,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 1.0,
          "glrt_2log_lr": 67.5,
          "persistence": 0.58,
          "lock_residual_px": 3.14,
          "modulation_r2": 0.0,
          "rgb_specular_score": 1.0,
          "reflection_prob": 1.0,
          "conformal_group": "clear",
          "depth_m": 8.95,
          "A_phys_cm2": 12.7,
          "L_phys_cm": 7.9,
          "I_eq": 331.8,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 1.0,
          "glrt_2log_lr": 42.2,
          "persistence": 0.33,
          "lock_residual_px": 10.24,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.57,
          "reflection_prob": 1.0,
          "conformal_group": "clear",
          "depth_m": 9.42,
          "A_phys_cm2": 22.3,
          "L_phys_cm": 9.9,
          "I_eq": 371.8,
          "severity": "轻度电晕",
          "reposition_plan": null
        }
      ],
      "telemetry": {
        "seq_id": "seq_0030",
        "has_discharge": true,
        "part_name": "#2 Insulator_Arc_Host",
        "part_class": "insulator_string",
        "confidence": 0.94,
        "conformal_group": "clear",
        "conformal_abstain": false,
        "conformal_candidate_names": [
          "#2 insulator_string (95%)"
        ],
        "est_depth_m": 8.23,
        "area_px": null,
        "area_phys_cm2": 1002.6,
        "major_axis_cm": 134.7,
        "aspect_ratio": 5.08,
        "i_eq": 36286.8,
        "severity_tier": "危急污闪前兆",
        "modulation_r2": 0.86,
        "lock_residual_px": 2.69,
        "glrt_2log_lr": 1578.4,
        "persistence": 1.0,
        "discharge_mode": "flashover_risk",
        "trend_label": "escalating",
        "flashover_warning": "危急",
        "escalation_index": 1.43,
        "arc_length_cm_max": 134.7,
        "i_eq_max": 82862.1,
        "trend_slopes": {
          "saturation_frames": 3.0,
          "arc_length_cm_max": 134.676,
          "arc_length_cm_mean": 90.727,
          "length_slope_cm_s": 329.35,
          "area_slope_cm2_s": 3922.817,
          "log_intensity_slope_per_s": 6.745,
          "length_growth_ratio": 2.268,
          "area_growth_ratio": 2.664,
          "intensity_growth_ratio": 3.831,
          "blue_white_score_dn": 1.754
        },
        "reposition_plan": null
      },
      "mode_classifier": {
        "predicted_class": "flashover_risk",
        "predicted_trend": "escalating",
        "warning_level": "危急",
        "escalation_index": 1.4346639451237386,
        "features": {
          "source": "uv_footprint",
          "frames_observed": 12,
          "frame_count": 12,
          "modulation_r2": 0.8647558260903203,
          "legacy_modulation_r2": 0.4829384793315731,
          "log_modulation_r2": 0.8647558260903203,
          "L_phys_cm": {
            "mean": 90.7273984814421,
            "max": 134.6764030431364,
            "median": 95.69187104331074,
            "ratio": 2.268024208462047,
            "slope": 329.35000952302386,
            "fitted_change": 1.2619846267169819
          },
          "A_phys_cm2": {
            "mean": 976.2317996458361,
            "max": 1514.2400104186179,
            "median": 1002.5805921649953,
            "ratio": 2.663805168520016,
            "slope": 3922.816984527072,
            "fitted_change": 1.4346639451237386
          },
          "I_eq": {
            "mean": 37887.054298281204,
            "max": 82862.10950872478,
            "median": 36286.80966896616,
            "ratio": 3.830789237373941,
            "slope": 6.745383169931621,
            "fitted_change": 2.4733071623082608
          },
          "aspect_ratio": {
            "mean": 5.065334242874413,
            "max": 7.371320728076049,
            "median": 5.080090510887757,
            "ratio": 1.9932870875981354,
            "slope": 14.570130697642048,
            "fitted_change": 1.0516311164834917
          },
          "blue_white_contrast_dn": {
            "mean": 1.7896766861279805,
            "max": 2.350090503692627,
            "median": 1.7542959451675415,
            "ratio": 1.0639967947649203,
            "slope": 0.5057165026664734,
            "fitted_change": 0.10570017266575342
          },
          "blue_white_fraction": {
            "mean": 0.3764737018230593,
            "max": 0.7596330275229358,
            "median": 0.3343838655688679,
            "ratio": 0.9532501800927342,
            "slope": -0.12312463820794504,
            "fitted_change": -0.13501159991509384
          },
          "part_axis_alignment": {
            "mean": 0.9901514078076675,
            "max": 0.9999905590006575,
            "median": 0.9983992735809879,
            "ratio": 1.012150200952007,
            "slope": 0.044466294865219,
            "fitted_change": 0.016330448697912035
          },
          "median_depth_m": 8.229526996612549,
          "saturation_frames": 3,
          "arc_length_cm_max": 134.6764030431364,
          "arc_length_cm_mean": 90.7273984814421,
          "I_eq_max": 82862.10950872478,
          "I_eq_mean": 37887.054298281204,
          "length_slope_cm_s": 329.35000952302386,
          "area_slope_cm2_s": 3922.816984527072,
          "log_intensity_slope_per_s": 6.745383169931621,
          "length_growth_ratio": 2.268024208462047,
          "area_growth_ratio": 2.663805168520016,
          "intensity_growth_ratio": 3.830789237373941,
          "blue_white_score_dn": 1.7542959451675415,
          "phys_discharge_probability": null,
          "daylight_score": 1.0,
          "modulation_source": "log_envelope"
        }
      },
      "diagnosis_report": {
        "fault_type": "绝缘子串危急污闪前兆放电",
        "risk_level": "危急",
        "risk_code": "critical",
        "health_score": 18,
        "summary_one_liner": "#2绝缘子串危急污闪前兆，等效辐射强度36286.8DN·m²，放电长度134.7cm，趋势持续升级",
        "physical_evidence": [
          "距离-增益修正等效紫外辐射强度I_eq=36286.8 DN·m²，峰值达82862.1 DN·m²，远超危急阈值",
          "物理放电面积A_phys=1002.6 cm²，放电通道物理长度arc_length_cm_max=134.7 cm，长宽比5.08，呈贯穿性放电特征",
          "100Hz交流全波调制拟合度R²=0.86，多帧刚体锁定残差lock_residual_px=2.69 px，放电信号稳定且持续",
          "演化趋势escalating，长度增长比2.268、面积增长比2.664、强度增长比3.831，长度斜率329.35 cm/s，面积斜率3922.817 cm²/s"
        ],
        "trend_assessment": "放电呈持续升级态势，长度、面积及强度增长比均大于2，结合危急污闪前兆分型，污闪风险极高，短期内可能发展为贯穿性闪络。",
        "maintenance_actions": [
          "立即申请停电，对#2绝缘子串进行清扫、检查及更换，并开展绝缘子污秽度检测",
          "加强该区域紫外双光在线监测，缩短巡检周期，同步核查相邻绝缘子串状态",
          "结合气象条件评估污闪风险，必要时采取带电水冲洗或喷涂RTV防污闪涂料等临时措施"
        ],
        "robot_reposition_cmd": "当前置信充分且无遮挡，无需换位，自动留证归档。",
        "generator_meta": {
          "provider": "DeepSeek-V4.1-Flash (Non-Thinking)",
          "model": "deepseek-flash",
          "thinking": "disabled",
          "cached": false,
          "prompt_tokens": 802,
          "completion_tokens": 424,
          "total_tokens": 1226
        }
      },
      "frames": [
        {
          "frame": 0,
          "base": "assets/seq_0030/base_00.jpg",
          "phys": "assets/seq_0030/phys_00.jpg",
          "uv": "assets/seq_0030/uv_00.jpg",
          "depth": "assets/seq_0030/depth_00.jpg",
          "gt": "assets/seq_0030/gt_00.jpg"
        },
        {
          "frame": 1,
          "base": "assets/seq_0030/base_01.jpg",
          "phys": "assets/seq_0030/phys_01.jpg",
          "uv": "assets/seq_0030/uv_01.jpg",
          "depth": "assets/seq_0030/depth_01.jpg",
          "gt": "assets/seq_0030/gt_01.jpg"
        },
        {
          "frame": 2,
          "base": "assets/seq_0030/base_02.jpg",
          "phys": "assets/seq_0030/phys_02.jpg",
          "uv": "assets/seq_0030/uv_02.jpg",
          "depth": "assets/seq_0030/depth_02.jpg",
          "gt": "assets/seq_0030/gt_02.jpg"
        },
        {
          "frame": 3,
          "base": "assets/seq_0030/base_03.jpg",
          "phys": "assets/seq_0030/phys_03.jpg",
          "uv": "assets/seq_0030/uv_03.jpg",
          "depth": "assets/seq_0030/depth_03.jpg",
          "gt": "assets/seq_0030/gt_03.jpg"
        },
        {
          "frame": 4,
          "base": "assets/seq_0030/base_04.jpg",
          "phys": "assets/seq_0030/phys_04.jpg",
          "uv": "assets/seq_0030/uv_04.jpg",
          "depth": "assets/seq_0030/depth_04.jpg",
          "gt": "assets/seq_0030/gt_04.jpg"
        },
        {
          "frame": 5,
          "base": "assets/seq_0030/base_05.jpg",
          "phys": "assets/seq_0030/phys_05.jpg",
          "uv": "assets/seq_0030/uv_05.jpg",
          "depth": "assets/seq_0030/depth_05.jpg",
          "gt": "assets/seq_0030/gt_05.jpg"
        },
        {
          "frame": 6,
          "base": "assets/seq_0030/base_06.jpg",
          "phys": "assets/seq_0030/phys_06.jpg",
          "uv": "assets/seq_0030/uv_06.jpg",
          "depth": "assets/seq_0030/depth_06.jpg",
          "gt": "assets/seq_0030/gt_06.jpg"
        },
        {
          "frame": 7,
          "base": "assets/seq_0030/base_07.jpg",
          "phys": "assets/seq_0030/phys_07.jpg",
          "uv": "assets/seq_0030/uv_07.jpg",
          "depth": "assets/seq_0030/depth_07.jpg",
          "gt": "assets/seq_0030/gt_07.jpg"
        },
        {
          "frame": 8,
          "base": "assets/seq_0030/base_08.jpg",
          "phys": "assets/seq_0030/phys_08.jpg",
          "uv": "assets/seq_0030/uv_08.jpg",
          "depth": "assets/seq_0030/depth_08.jpg",
          "gt": "assets/seq_0030/gt_08.jpg"
        },
        {
          "frame": 9,
          "base": "assets/seq_0030/base_09.jpg",
          "phys": "assets/seq_0030/phys_09.jpg",
          "uv": "assets/seq_0030/uv_09.jpg",
          "depth": "assets/seq_0030/depth_09.jpg",
          "gt": "assets/seq_0030/gt_09.jpg"
        },
        {
          "frame": 10,
          "base": "assets/seq_0030/base_10.jpg",
          "phys": "assets/seq_0030/phys_10.jpg",
          "uv": "assets/seq_0030/uv_10.jpg",
          "depth": "assets/seq_0030/depth_10.jpg",
          "gt": "assets/seq_0030/gt_10.jpg"
        },
        {
          "frame": 11,
          "base": "assets/seq_0030/base_11.jpg",
          "phys": "assets/seq_0030/phys_11.jpg",
          "uv": "assets/seq_0030/uv_11.jpg",
          "depth": "assets/seq_0030/depth_11.jpg",
          "gt": "assets/seq_0030/gt_11.jpg"
        }
      ]
    },
    {
      "seq_id": "seq_0031",
      "group_tag": "discharge_mode",
      "title": "扩展场景7：白天绝缘子瞬态沿面电弧自行熄灭对照组（负演化斜率）",
      "render_tier": "ultra_hd_1280x720_24spp",
      "scenario_type": "self_extinguishing_arc_day",
      "is_night": false,
      "ambient_klux": 80.0,
      "snr_db": 8.8,
      "gain": 1.0,
      "baseline_m": 0.09,
      "fx": 1093.3333333333333,
      "fps": 30.0,
      "gt_event": {
        "target_instance_id": 2,
        "target_class": "insulator_string",
        "target_name": "Insulator_Arc_Host",
        "target_depth_m": 8.49,
        "mean_occlusion_ratio": 0.0,
        "discharge_type": "self_extinguishing_arc",
        "trend_label": "extinguishing",
        "arc_lengths_m": [
          0.72,
          0.6832,
          0.6383,
          0.5898,
          0.5388,
          0.4858,
          0.4311,
          0.3751,
          0.3179,
          0.2595,
          0.2002,
          0.14
        ]
      },
      "method_stats": {
        "Rodrigues2025_2DBoxNearest": {
          "inference_ms": 164.6,
          "counts": {
            "true": 1,
            "glint": 46,
            "occluded": 0,
            "accepted": 105,
            "abstained": 0,
            "true_detected": 1,
            "glint_false_positive": 3,
            "correct_part": 1,
            "correct_occluded": 0,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 3,
            "unmatched_alarms": 101
          }
        },
        "SingleFrameDirectOverlay": {
          "inference_ms": 200.1,
          "counts": {
            "true": 1,
            "glint": 46,
            "occluded": 0,
            "accepted": 40,
            "abstained": 65,
            "true_detected": 1,
            "glint_false_positive": 2,
            "correct_part": 1,
            "correct_occluded": 0,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 3,
            "unmatched_alarms": 37
          }
        },
        "OtsuMultiFrameAvg": {
          "inference_ms": 843.5,
          "counts": {
            "true": 1,
            "glint": 46,
            "occluded": 0,
            "accepted": 1558,
            "abstained": 1821,
            "true_detected": 0,
            "glint_false_positive": 20,
            "correct_part": 0,
            "correct_occluded": 0,
            "true_detected_before_abstention": 0,
            "glint_false_positive_before_abstention": 34,
            "unmatched_alarms": 1538
          }
        },
        "PhysAttrib": {
          "inference_ms": 3239.7,
          "counts": {
            "true": 1,
            "glint": 46,
            "occluded": 0,
            "accepted": 3,
            "abstained": 4,
            "true_detected": 0,
            "glint_false_positive": 2,
            "correct_part": 0,
            "correct_occluded": 0,
            "true_detected_before_abstention": 0,
            "glint_false_positive_before_abstention": 2,
            "unmatched_alarms": 1
          }
        }
      },
      "top_phys_candidates": [
        {
          "is_true_discharge": true,
          "abstain": false,
          "pred_instance_id": 2,
          "part_name": "Insulator_Arc_Host",
          "confidence": 0.894,
          "glrt_2log_lr": 17640.5,
          "persistence": 1.0,
          "lock_residual_px": 5.47,
          "modulation_r2": 0.7,
          "rgb_specular_score": 1.0,
          "reflection_prob": 0.041,
          "conformal_group": "clear",
          "depth_m": 8.34,
          "A_phys_cm2": 133.4,
          "L_phys_cm": 22.3,
          "I_eq": 7907.8,
          "severity": null,
          "reposition_plan": null
        },
        {
          "is_true_discharge": true,
          "abstain": false,
          "pred_instance_id": 4,
          "part_name": "Bushing_ArcBay",
          "confidence": 0.845,
          "glrt_2log_lr": 2937.6,
          "persistence": 0.83,
          "lock_residual_px": 7.41,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.139,
          "conformal_group": "clear",
          "depth_m": 9.02,
          "A_phys_cm2": 8.9,
          "L_phys_cm": 3.7,
          "I_eq": 1319.5,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": true,
          "abstain": false,
          "pred_instance_id": 10,
          "part_name": "Gantry_BackBay",
          "confidence": 0.683,
          "glrt_2log_lr": 2461.7,
          "persistence": 1.0,
          "lock_residual_px": 2.96,
          "modulation_r2": 0.38,
          "rgb_specular_score": 1.0,
          "reflection_prob": 0.296,
          "conformal_group": "clear",
          "depth_m": 11.82,
          "A_phys_cm2": 17.5,
          "L_phys_cm": 5.6,
          "I_eq": 2063.2,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.871,
          "glrt_2log_lr": 19908.5,
          "persistence": 1.0,
          "lock_residual_px": 0.97,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.64,
          "reflection_prob": 0.871,
          "conformal_group": "clear",
          "depth_m": 8.78,
          "A_phys_cm2": 12.2,
          "L_phys_cm": 4.5,
          "I_eq": 2967.8,
          "severity": null,
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.973,
          "glrt_2log_lr": 933.2,
          "persistence": 0.42,
          "lock_residual_px": 9.81,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.973,
          "conformal_group": "clear",
          "depth_m": 9.55,
          "A_phys_cm2": 6.9,
          "L_phys_cm": 3.5,
          "I_eq": 400.1,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.984,
          "glrt_2log_lr": 12101.7,
          "persistence": 0.83,
          "lock_residual_px": 9.04,
          "modulation_r2": 0.27,
          "rgb_specular_score": 1.0,
          "reflection_prob": 0.984,
          "conformal_group": "clear",
          "depth_m": 8.36,
          "A_phys_cm2": 154.9,
          "L_phys_cm": 23.2,
          "I_eq": 8279.9,
          "severity": null,
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 1.0,
          "glrt_2log_lr": 368.2,
          "persistence": 0.17,
          "lock_residual_px": 13.07,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.54,
          "reflection_prob": 1.0,
          "conformal_group": "clear",
          "depth_m": 8.28,
          "A_phys_cm2": 9.2,
          "L_phys_cm": 3.7,
          "I_eq": 1712.1,
          "severity": null,
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 1.0,
          "glrt_2log_lr": 1639.7,
          "persistence": 0.58,
          "lock_residual_px": 5.62,
          "modulation_r2": 0.0,
          "rgb_specular_score": 1.0,
          "reflection_prob": 1.0,
          "conformal_group": "clear",
          "depth_m": 7.23,
          "A_phys_cm2": 7.4,
          "L_phys_cm": 3.5,
          "I_eq": 1253.3,
          "severity": null,
          "reposition_plan": null
        }
      ],
      "telemetry": {
        "seq_id": "seq_0031",
        "has_discharge": true,
        "part_name": "#2 Insulator_Arc_Host",
        "part_class": "insulator_string",
        "confidence": 0.016,
        "conformal_group": "clear",
        "conformal_abstain": false,
        "conformal_candidate_names": [
          "#2 insulator_string (95%)"
        ],
        "est_depth_m": 8.36,
        "area_px": null,
        "area_phys_cm2": 549.1,
        "major_axis_cm": 92.9,
        "aspect_ratio": 3.38,
        "i_eq": 18553.9,
        "severity_tier": "强放电隐患",
        "modulation_r2": 0.92,
        "lock_residual_px": 5.47,
        "glrt_2log_lr": 17640.5,
        "persistence": 1.0,
        "discharge_mode": "surface_arc",
        "trend_label": "extinguishing",
        "flashover_warning": "严重",
        "escalation_index": -1.5,
        "arc_length_cm_max": 92.9,
        "i_eq_max": 51138.1,
        "trend_slopes": {
          "saturation_frames": 3.0,
          "arc_length_cm_max": 92.949,
          "arc_length_cm_mean": 57.194,
          "length_slope_cm_s": -192.645,
          "area_slope_cm2_s": -2245.729,
          "log_intensity_slope_per_s": -8.017,
          "length_growth_ratio": 0.494,
          "area_growth_ratio": 0.421,
          "intensity_growth_ratio": 0.205,
          "blue_white_score_dn": 3.492
        },
        "reposition_plan": null
      },
      "mode_classifier": {
        "predicted_class": "surface_arc",
        "predicted_trend": "extinguishing",
        "warning_level": "严重",
        "escalation_index": -1.4996485036641536,
        "features": {
          "source": "uv_footprint",
          "frames_observed": 12,
          "frame_count": 12,
          "modulation_r2": 0.9166164528439336,
          "legacy_modulation_r2": 0.2743062680816001,
          "log_modulation_r2": 0.9166164528439336,
          "L_phys_cm": {
            "mean": 57.19388027880718,
            "max": 92.94900284660723,
            "median": 58.38888457556784,
            "ratio": 0.4935669988439878,
            "slope": -192.6448237332944,
            "fitted_change": -1.2097582593388265
          },
          "A_phys_cm2": {
            "mean": 591.5748891679006,
            "max": 959.9636943289016,
            "median": 549.0845459706579,
            "ratio": 0.4211352452403181,
            "slope": -2245.728593863659,
            "fitted_change": -1.4996485036641536
          },
          "I_eq": {
            "mean": 21546.150657318813,
            "max": 51138.07430941325,
            "median": 18553.867314160307,
            "ratio": 0.20470077947262638,
            "slope": -8.016845915324083,
            "fitted_change": -2.9395101689521637
          },
          "aspect_ratio": {
            "mean": 3.3526248596290977,
            "max": 5.483845458156471,
            "median": 3.3841991106058185,
            "ratio": 0.655685210158823,
            "slope": -8.955261238303654,
            "fitted_change": -0.9702726346944158
          },
          "blue_white_contrast_dn": {
            "mean": 5.153348068396251,
            "max": 15.029021263122559,
            "median": 3.492063522338867,
            "ratio": 3.212057329340203,
            "slope": 25.171528617540996,
            "fitted_change": 2.643010481927521
          },
          "blue_white_fraction": {
            "mean": 0.35481525816832193,
            "max": 0.9326923076923077,
            "median": 0.23373237546958092,
            "ratio": 3.646947826720939,
            "slope": 1.9130171129428737,
            "fitted_change": 3.0010374329607683
          },
          "part_axis_alignment": {
            "mean": 0.9429726413405638,
            "max": 0.9984978493090215,
            "median": 0.9830588609255948,
            "ratio": 0.9772190662906681,
            "slope": -0.19588330804288062,
            "fitted_change": -0.07306162679628098
          },
          "median_depth_m": 8.359342575073242,
          "saturation_frames": 3,
          "arc_length_cm_max": 92.94900284660723,
          "arc_length_cm_mean": 57.19388027880718,
          "I_eq_max": 51138.07430941325,
          "I_eq_mean": 21546.150657318813,
          "length_slope_cm_s": -192.6448237332944,
          "area_slope_cm2_s": -2245.728593863659,
          "log_intensity_slope_per_s": -8.016845915324083,
          "length_growth_ratio": 0.4935669988439878,
          "area_growth_ratio": 0.4211352452403181,
          "intensity_growth_ratio": 0.20470077947262638,
          "blue_white_score_dn": 3.492063522338867,
          "phys_discharge_probability": 0.016428026689088382,
          "daylight_score": 1.0,
          "modulation_source": "log_envelope"
        }
      },
      "diagnosis_report": {
        "fault_type": "绝缘子串表面电弧放电",
        "risk_level": "严重",
        "risk_code": "major",
        "health_score": 35,
        "summary_one_liner": "#2绝缘子串强放电隐患，弧长92.9cm，I_eq 18553.9，调制R²0.92，趋势熄灭但污闪风险严重",
        "physical_evidence": [
          "等效紫外辐射强度I_eq=18553.9 DN·m²，峰值I_eq_max=51138.1 DN·m²，属强放电量级",
          "放电通道物理长度arc_length_cm_max=92.9 cm，物理放电面积A_phys=549.1 cm²，形态呈细长电弧（长宽比3.38）",
          "100Hz交流全波调制拟合度R²=0.92，多帧刚体锁定残差5.47 px，符合表面电弧放电特征",
          "演化斜率：长度斜率-192.645 cm/s，面积斜率-2245.729 cm²/s，强度对数斜率-8.017 /s，趋势标签为熄灭（extinguishing）"
        ],
        "trend_assessment": "当前放电呈快速熄灭趋势（长度、面积、强度斜率均为负），但历史峰值弧长92.9 cm且闪络预警等级为严重，污闪风险仍存，需持续监测复燃可能。",
        "maintenance_actions": [
          "立即安排紫外双光机器人对#2绝缘子串进行近距离复测，重点检查表面污秽、破损及放电痕迹，并清扫或更换绝缘子。",
          "结合停电计划开展绝缘子串零值检测及憎水性试验，评估污闪风险，必要时喷涂RTV防污闪涂料。",
          "加强该区域污秽度监测，缩短清扫周期，并检查相邻绝缘子串是否存在类似放电隐患。"
        ],
        "robot_reposition_cmd": "当前无遮挡且共形组为clear，置信充分，无需换位；机器人自动留证归档，并建议在下一巡检周期对#2绝缘子串进行多角度复拍以确认放电是否完全熄灭。",
        "generator_meta": {
          "provider": "DeepSeek-V4.1-Flash (Non-Thinking)",
          "model": "deepseek-flash",
          "thinking": "disabled",
          "cached": false,
          "prompt_tokens": 802,
          "completion_tokens": 475,
          "total_tokens": 1277
        }
      },
      "frames": [
        {
          "frame": 0,
          "base": "assets/seq_0031/base_00.jpg",
          "phys": "assets/seq_0031/phys_00.jpg",
          "uv": "assets/seq_0031/uv_00.jpg",
          "depth": "assets/seq_0031/depth_00.jpg",
          "gt": "assets/seq_0031/gt_00.jpg"
        },
        {
          "frame": 1,
          "base": "assets/seq_0031/base_01.jpg",
          "phys": "assets/seq_0031/phys_01.jpg",
          "uv": "assets/seq_0031/uv_01.jpg",
          "depth": "assets/seq_0031/depth_01.jpg",
          "gt": "assets/seq_0031/gt_01.jpg"
        },
        {
          "frame": 2,
          "base": "assets/seq_0031/base_02.jpg",
          "phys": "assets/seq_0031/phys_02.jpg",
          "uv": "assets/seq_0031/uv_02.jpg",
          "depth": "assets/seq_0031/depth_02.jpg",
          "gt": "assets/seq_0031/gt_02.jpg"
        },
        {
          "frame": 3,
          "base": "assets/seq_0031/base_03.jpg",
          "phys": "assets/seq_0031/phys_03.jpg",
          "uv": "assets/seq_0031/uv_03.jpg",
          "depth": "assets/seq_0031/depth_03.jpg",
          "gt": "assets/seq_0031/gt_03.jpg"
        },
        {
          "frame": 4,
          "base": "assets/seq_0031/base_04.jpg",
          "phys": "assets/seq_0031/phys_04.jpg",
          "uv": "assets/seq_0031/uv_04.jpg",
          "depth": "assets/seq_0031/depth_04.jpg",
          "gt": "assets/seq_0031/gt_04.jpg"
        },
        {
          "frame": 5,
          "base": "assets/seq_0031/base_05.jpg",
          "phys": "assets/seq_0031/phys_05.jpg",
          "uv": "assets/seq_0031/uv_05.jpg",
          "depth": "assets/seq_0031/depth_05.jpg",
          "gt": "assets/seq_0031/gt_05.jpg"
        },
        {
          "frame": 6,
          "base": "assets/seq_0031/base_06.jpg",
          "phys": "assets/seq_0031/phys_06.jpg",
          "uv": "assets/seq_0031/uv_06.jpg",
          "depth": "assets/seq_0031/depth_06.jpg",
          "gt": "assets/seq_0031/gt_06.jpg"
        },
        {
          "frame": 7,
          "base": "assets/seq_0031/base_07.jpg",
          "phys": "assets/seq_0031/phys_07.jpg",
          "uv": "assets/seq_0031/uv_07.jpg",
          "depth": "assets/seq_0031/depth_07.jpg",
          "gt": "assets/seq_0031/gt_07.jpg"
        },
        {
          "frame": 8,
          "base": "assets/seq_0031/base_08.jpg",
          "phys": "assets/seq_0031/phys_08.jpg",
          "uv": "assets/seq_0031/uv_08.jpg",
          "depth": "assets/seq_0031/depth_08.jpg",
          "gt": "assets/seq_0031/gt_08.jpg"
        },
        {
          "frame": 9,
          "base": "assets/seq_0031/base_09.jpg",
          "phys": "assets/seq_0031/phys_09.jpg",
          "uv": "assets/seq_0031/uv_09.jpg",
          "depth": "assets/seq_0031/depth_09.jpg",
          "gt": "assets/seq_0031/gt_09.jpg"
        },
        {
          "frame": 10,
          "base": "assets/seq_0031/base_10.jpg",
          "phys": "assets/seq_0031/phys_10.jpg",
          "uv": "assets/seq_0031/uv_10.jpg",
          "depth": "assets/seq_0031/depth_10.jpg",
          "gt": "assets/seq_0031/gt_10.jpg"
        },
        {
          "frame": 11,
          "base": "assets/seq_0031/base_11.jpg",
          "phys": "assets/seq_0031/phys_11.jpg",
          "uv": "assets/seq_0031/uv_11.jpg",
          "depth": "assets/seq_0031/depth_11.jpg",
          "gt": "assets/seq_0031/gt_11.jpg"
        }
      ]
    },
    {
      "seq_id": "seq_0032",
      "group_tag": "discharge_mode",
      "title": "扩展场景8：夜间潮湿污秽绝缘子污闪前兆剧烈恶化（危急告警验证）",
      "render_tier": "ultra_hd_1280x720_24spp",
      "scenario_type": "flashover_escalation_night",
      "is_night": true,
      "ambient_klux": 0.06,
      "snr_db": 10.8,
      "gain": 1.15,
      "baseline_m": 0.09,
      "fx": 1093.3333333333333,
      "fps": 30.0,
      "gt_event": {
        "target_instance_id": 2,
        "target_class": "insulator_string",
        "target_name": "Insulator_Arc_Host",
        "target_depth_m": 8.38,
        "mean_occlusion_ratio": 0.0,
        "discharge_type": "flashover_escalation",
        "trend_label": "escalating",
        "arc_lengths_m": [
          0.28,
          0.3587,
          0.4546,
          0.5583,
          0.6674,
          0.7808,
          0.8976,
          1.0174,
          1.1398,
          1.2645,
          1.3913,
          1.52
        ]
      },
      "method_stats": {
        "Rodrigues2025_2DBoxNearest": {
          "inference_ms": 55.0,
          "counts": {
            "true": 1,
            "glint": 0,
            "occluded": 0,
            "accepted": 2,
            "abstained": 0,
            "true_detected": 1,
            "glint_false_positive": 0,
            "correct_part": 1,
            "correct_occluded": 0,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 0,
            "unmatched_alarms": 1
          }
        },
        "SingleFrameDirectOverlay": {
          "inference_ms": 32.0,
          "counts": {
            "true": 1,
            "glint": 0,
            "occluded": 0,
            "accepted": 2,
            "abstained": 0,
            "true_detected": 1,
            "glint_false_positive": 0,
            "correct_part": 1,
            "correct_occluded": 0,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 0,
            "unmatched_alarms": 1
          }
        },
        "OtsuMultiFrameAvg": {
          "inference_ms": 1844.7,
          "counts": {
            "true": 1,
            "glint": 0,
            "occluded": 0,
            "accepted": 3464,
            "abstained": 3871,
            "true_detected": 0,
            "glint_false_positive": 0,
            "correct_part": 0,
            "correct_occluded": 0,
            "true_detected_before_abstention": 0,
            "glint_false_positive_before_abstention": 0,
            "unmatched_alarms": 3464
          }
        },
        "PhysAttrib": {
          "inference_ms": 1103.7,
          "counts": {
            "true": 1,
            "glint": 0,
            "occluded": 0,
            "accepted": 2,
            "abstained": 0,
            "true_detected": 1,
            "glint_false_positive": 0,
            "correct_part": 1,
            "correct_occluded": 0,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 0,
            "unmatched_alarms": 1
          }
        }
      },
      "top_phys_candidates": [
        {
          "is_true_discharge": true,
          "abstain": false,
          "pred_instance_id": 2,
          "part_name": "Insulator_Arc_Host",
          "confidence": 0.898,
          "glrt_2log_lr": 28187.0,
          "persistence": 1.0,
          "lock_residual_px": 5.52,
          "modulation_r2": 0.57,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.035,
          "conformal_group": "clear",
          "depth_m": 8.26,
          "A_phys_cm2": 117.5,
          "L_phys_cm": 24.0,
          "I_eq": 5562.3,
          "severity": "中度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": true,
          "abstain": false,
          "pred_instance_id": 2,
          "part_name": "Insulator_Arc_Host",
          "confidence": 0.878,
          "glrt_2log_lr": 10214.4,
          "persistence": 0.92,
          "lock_residual_px": 7.77,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.064,
          "conformal_group": "clear",
          "depth_m": 8.22,
          "A_phys_cm2": 97.3,
          "L_phys_cm": 22.5,
          "I_eq": 3587.5,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.732,
          "glrt_2log_lr": 36.6,
          "persistence": 0.42,
          "lock_residual_px": 3.14,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.732,
          "conformal_group": "clear",
          "depth_m": 8.95,
          "A_phys_cm2": 0.7,
          "L_phys_cm": 0.9,
          "I_eq": 89.2,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.801,
          "glrt_2log_lr": 1482.8,
          "persistence": 0.42,
          "lock_residual_px": 8.35,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.801,
          "conformal_group": "clear",
          "depth_m": 8.59,
          "A_phys_cm2": 45.1,
          "L_phys_cm": 14.9,
          "I_eq": 2962.6,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.906,
          "glrt_2log_lr": 225.2,
          "persistence": 0.25,
          "lock_residual_px": null,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.906,
          "conformal_group": "occluded_risk",
          "depth_m": 8.65,
          "A_phys_cm2": 5.6,
          "L_phys_cm": 6.4,
          "I_eq": 106.5,
          "severity": "轻度电晕",
          "reposition_plan": {
            "direction": "右移",
            "delta_x_m": 0.15564053117565518,
            "delta_pitch_deg": 6.252851250723323,
            "front_depth_m": 8.880539894104004,
            "target_depth_m": 13.46864128112793,
            "geometry_only": true,
            "target_hypothesis": 10,
            "foreground_instance_id": 2
          }
        }
      ],
      "telemetry": {
        "seq_id": "seq_0032",
        "has_discharge": true,
        "part_name": "#2 Insulator_Arc_Host",
        "part_class": "insulator_string",
        "confidence": 0.936,
        "conformal_group": "clear",
        "conformal_abstain": false,
        "conformal_candidate_names": [
          "#2 insulator_string (95%)"
        ],
        "est_depth_m": 8.33,
        "area_px": null,
        "area_phys_cm2": 964.2,
        "major_axis_cm": 135.1,
        "aspect_ratio": 4.86,
        "i_eq": 23835.7,
        "severity_tier": "危急污闪前兆",
        "modulation_r2": 0.94,
        "lock_residual_px": 5.52,
        "glrt_2log_lr": 28187.0,
        "persistence": 1.0,
        "discharge_mode": "flashover_risk",
        "trend_label": "escalating",
        "flashover_warning": "危急",
        "escalation_index": 1.43,
        "arc_length_cm_max": 135.1,
        "i_eq_max": 59139.4,
        "trend_slopes": {
          "saturation_frames": 2.0,
          "arc_length_cm_max": 135.079,
          "arc_length_cm_mean": 92.818,
          "length_slope_cm_s": 332.906,
          "area_slope_cm2_s": 3753.146,
          "log_intensity_slope_per_s": 6.613,
          "length_growth_ratio": 2.27,
          "area_growth_ratio": 2.412,
          "intensity_growth_ratio": 4.06,
          "blue_white_score_dn": 1.682
        },
        "reposition_plan": null
      },
      "mode_classifier": {
        "predicted_class": "flashover_risk",
        "predicted_trend": "escalating",
        "warning_level": "危急",
        "escalation_index": 1.42719732431204,
        "features": {
          "source": "uv_footprint",
          "frames_observed": 12,
          "frame_count": 12,
          "modulation_r2": 0.938463238693731,
          "legacy_modulation_r2": 0.0,
          "log_modulation_r2": 0.938463238693731,
          "L_phys_cm": {
            "mean": 92.81843118777549,
            "max": 135.07938364762552,
            "median": 99.82384606693881,
            "ratio": 2.2704506305388272,
            "slope": 332.90580054273926,
            "fitted_change": 1.2228086274811636
          },
          "A_phys_cm2": {
            "mean": 940.8622974419342,
            "max": 1571.789667988839,
            "median": 964.2348582314344,
            "ratio": 2.4115064591628776,
            "slope": 3753.1456627535517,
            "fitted_change": 1.42719732431204
          },
          "I_eq": {
            "mean": 26505.09410469334,
            "max": 59139.377188415376,
            "median": 23835.723003019335,
            "ratio": 4.060237742370038,
            "slope": 6.612802341045427,
            "fitted_change": 2.4246941917166565
          },
          "aspect_ratio": {
            "mean": 4.849161828855567,
            "max": 6.946175982937005,
            "median": 4.863353934476713,
            "ratio": 1.9330245840081892,
            "slope": 11.670791528398167,
            "fitted_change": 0.8799051610747657
          },
          "blue_white_contrast_dn": {
            "mean": 1.9299727876981099,
            "max": 4.165224552154541,
            "median": 1.682288110256195,
            "ratio": 0.5471710162581794,
            "slope": -5.806414067745209,
            "fitted_change": -1.265549270976152
          },
          "blue_white_fraction": {
            "mean": 0.13231566698224803,
            "max": 0.26375404530744334,
            "median": 0.1146690408940194,
            "ratio": 0.5705633134244398,
            "slope": -0.3889146255972611,
            "fitted_change": -1.2435966000401057
          },
          "part_axis_alignment": {
            "mean": 0.9910135279295537,
            "max": 0.9999622305102382,
            "median": 0.9944260419219884,
            "ratio": 1.0072406074669906,
            "slope": 0.022563805369935214,
            "fitted_change": 0.00831976934787335
          },
          "median_depth_m": 8.331367015838623,
          "saturation_frames": 2,
          "arc_length_cm_max": 135.07938364762552,
          "arc_length_cm_mean": 92.81843118777549,
          "I_eq_max": 59139.377188415376,
          "I_eq_mean": 26505.09410469334,
          "length_slope_cm_s": 332.90580054273926,
          "area_slope_cm2_s": 3753.1456627535517,
          "log_intensity_slope_per_s": 6.612802341045427,
          "length_growth_ratio": 2.2704506305388272,
          "area_growth_ratio": 2.4115064591628776,
          "intensity_growth_ratio": 4.060237742370038,
          "blue_white_score_dn": 1.682288110256195,
          "phys_discharge_probability": 0.9357317783290279,
          "daylight_score": 0.0,
          "modulation_source": "log_envelope"
        }
      },
      "diagnosis_report": {
        "fault_type": "绝缘子串危急污闪前兆放电",
        "risk_level": "危急",
        "risk_code": "critical",
        "health_score": 18,
        "summary_one_liner": "#2绝缘子串危急污闪前兆，等效辐射强度23835.7，放电长度135.1cm，趋势升级",
        "physical_evidence": [
          "距离-增益修正等效紫外辐射强度I_eq=23835.7 DN·m²，峰值I_eq_max=59139.4 DN·m²，强度增长比4.06",
          "物理放电面积A_phys=964.2 cm²，放电通道物理长度arc_length_cm_max=135.1 cm，长度增长比2.27",
          "100Hz交流全波调制拟合度R²=0.94，多帧刚体锁定残差lock_residual_px=5.52 px，GLRT统计量2logLR=28187.0",
          "演化斜率：长度斜率332.906 cm/s，面积斜率3753.146 cm²/s，对数强度斜率6.613 /s，升级指数1.43，趋势标签escalating"
        ],
        "trend_assessment": "放电呈持续升级态势，长度与强度快速增长，结合危急污闪前兆分型，污闪风险极高，短期内可能发展为闪络。",
        "maintenance_actions": [
          "立即启动危急缺陷响应，转移负荷并申请停电，对#2绝缘子串进行清扫、憎水性检查及更换处理。",
          "停电前加强紫外与红外联合监测，记录放电演化数据，并做好防污闪应急准备。",
          "检查站内污秽等级与绝缘配置，评估是否需要调整爬距或喷涂RTV涂料。"
        ],
        "robot_reposition_cmd": "当前置信度0.936，共形组clear无遮挡，无需换位，自动留证归档。",
        "generator_meta": {
          "provider": "DeepSeek-V4.1-Flash (Non-Thinking)",
          "model": "deepseek-flash",
          "thinking": "disabled",
          "cached": false,
          "prompt_tokens": 801,
          "completion_tokens": 423,
          "total_tokens": 1224
        }
      },
      "frames": [
        {
          "frame": 0,
          "base": "assets/seq_0032/base_00.jpg",
          "phys": "assets/seq_0032/phys_00.jpg",
          "uv": "assets/seq_0032/uv_00.jpg",
          "depth": "assets/seq_0032/depth_00.jpg",
          "gt": "assets/seq_0032/gt_00.jpg"
        },
        {
          "frame": 1,
          "base": "assets/seq_0032/base_01.jpg",
          "phys": "assets/seq_0032/phys_01.jpg",
          "uv": "assets/seq_0032/uv_01.jpg",
          "depth": "assets/seq_0032/depth_01.jpg",
          "gt": "assets/seq_0032/gt_01.jpg"
        },
        {
          "frame": 2,
          "base": "assets/seq_0032/base_02.jpg",
          "phys": "assets/seq_0032/phys_02.jpg",
          "uv": "assets/seq_0032/uv_02.jpg",
          "depth": "assets/seq_0032/depth_02.jpg",
          "gt": "assets/seq_0032/gt_02.jpg"
        },
        {
          "frame": 3,
          "base": "assets/seq_0032/base_03.jpg",
          "phys": "assets/seq_0032/phys_03.jpg",
          "uv": "assets/seq_0032/uv_03.jpg",
          "depth": "assets/seq_0032/depth_03.jpg",
          "gt": "assets/seq_0032/gt_03.jpg"
        },
        {
          "frame": 4,
          "base": "assets/seq_0032/base_04.jpg",
          "phys": "assets/seq_0032/phys_04.jpg",
          "uv": "assets/seq_0032/uv_04.jpg",
          "depth": "assets/seq_0032/depth_04.jpg",
          "gt": "assets/seq_0032/gt_04.jpg"
        },
        {
          "frame": 5,
          "base": "assets/seq_0032/base_05.jpg",
          "phys": "assets/seq_0032/phys_05.jpg",
          "uv": "assets/seq_0032/uv_05.jpg",
          "depth": "assets/seq_0032/depth_05.jpg",
          "gt": "assets/seq_0032/gt_05.jpg"
        },
        {
          "frame": 6,
          "base": "assets/seq_0032/base_06.jpg",
          "phys": "assets/seq_0032/phys_06.jpg",
          "uv": "assets/seq_0032/uv_06.jpg",
          "depth": "assets/seq_0032/depth_06.jpg",
          "gt": "assets/seq_0032/gt_06.jpg"
        },
        {
          "frame": 7,
          "base": "assets/seq_0032/base_07.jpg",
          "phys": "assets/seq_0032/phys_07.jpg",
          "uv": "assets/seq_0032/uv_07.jpg",
          "depth": "assets/seq_0032/depth_07.jpg",
          "gt": "assets/seq_0032/gt_07.jpg"
        },
        {
          "frame": 8,
          "base": "assets/seq_0032/base_08.jpg",
          "phys": "assets/seq_0032/phys_08.jpg",
          "uv": "assets/seq_0032/uv_08.jpg",
          "depth": "assets/seq_0032/depth_08.jpg",
          "gt": "assets/seq_0032/gt_08.jpg"
        },
        {
          "frame": 9,
          "base": "assets/seq_0032/base_09.jpg",
          "phys": "assets/seq_0032/phys_09.jpg",
          "uv": "assets/seq_0032/uv_09.jpg",
          "depth": "assets/seq_0032/depth_09.jpg",
          "gt": "assets/seq_0032/gt_09.jpg"
        },
        {
          "frame": 10,
          "base": "assets/seq_0032/base_10.jpg",
          "phys": "assets/seq_0032/phys_10.jpg",
          "uv": "assets/seq_0032/uv_10.jpg",
          "depth": "assets/seq_0032/depth_10.jpg",
          "gt": "assets/seq_0032/gt_10.jpg"
        },
        {
          "frame": 11,
          "base": "assets/seq_0032/base_11.jpg",
          "phys": "assets/seq_0032/phys_11.jpg",
          "uv": "assets/seq_0032/uv_11.jpg",
          "depth": "assets/seq_0032/depth_11.jpg",
          "gt": "assets/seq_0032/gt_11.jpg"
        }
      ]
    },
    {
      "seq_id": "seq_0101",
      "group_tag": "cross_station",
      "title": "片场B(500kV开关场)·1：前景支柱绝缘子半遮挡SF6断路器电晕+双层母线反光",
      "render_tier": "ultra_hd_1280x720_24spp",
      "scenario_type": "occluded_weak_corona_with_glint",
      "is_night": false,
      "ambient_klux": 86.0,
      "snr_db": 4.8,
      "gain": 1.0,
      "baseline_m": 0.09,
      "fx": 1093.3333333333333,
      "fps": 30.0,
      "gt_event": {
        "target_instance_id": 4,
        "target_class": "circuit_breaker",
        "target_name": "SF6Breaker500kV_Mid",
        "target_depth_m": 10.92,
        "mean_occlusion_ratio": 0.83,
        "discharge_type": "occluded_weak_corona",
        "trend_label": null,
        "arc_lengths_m": null
      },
      "method_stats": {
        "Rodrigues2025_2DBoxNearest": {
          "inference_ms": 237.6,
          "counts": {
            "true": 1,
            "glint": 67,
            "occluded": 1,
            "accepted": 140,
            "abstained": 0,
            "true_detected": 1,
            "glint_false_positive": 3,
            "correct_part": 0,
            "correct_occluded": 0,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 3,
            "unmatched_alarms": 136
          }
        },
        "SingleFrameDirectOverlay": {
          "inference_ms": 167.7,
          "counts": {
            "true": 1,
            "glint": 67,
            "occluded": 1,
            "accepted": 88,
            "abstained": 52,
            "true_detected": 1,
            "glint_false_positive": 3,
            "correct_part": 1,
            "correct_occluded": 1,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 3,
            "unmatched_alarms": 84
          }
        },
        "OtsuMultiFrameAvg": {
          "inference_ms": 956.3,
          "counts": {
            "true": 1,
            "glint": 67,
            "occluded": 1,
            "accepted": 1574,
            "abstained": 1934,
            "true_detected": 1,
            "glint_false_positive": 28,
            "correct_part": 1,
            "correct_occluded": 1,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 37,
            "unmatched_alarms": 1545
          }
        },
        "PhysAttrib": {
          "inference_ms": 3524.6,
          "counts": {
            "true": 1,
            "glint": 67,
            "occluded": 1,
            "accepted": 0,
            "abstained": 3,
            "true_detected": 0,
            "glint_false_positive": 0,
            "correct_part": 0,
            "correct_occluded": 0,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 2,
            "unmatched_alarms": 0
          }
        }
      },
      "top_phys_candidates": [
        {
          "is_true_discharge": true,
          "abstain": true,
          "pred_instance_id": null,
          "part_name": "复拍候选集: SF6Breaker500kV_Mid(56%) / PostInsulator500kV_Front(39%)",
          "confidence": 0.555,
          "glrt_2log_lr": 16429.3,
          "persistence": 1.0,
          "lock_residual_px": 2.8,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.023,
          "conformal_group": "occluded_risk",
          "depth_m": 11.35,
          "A_phys_cm2": 66.8,
          "L_phys_cm": 13.4,
          "I_eq": 9510.6,
          "severity": "中度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": true,
          "abstain": true,
          "pred_instance_id": null,
          "part_name": "复拍候选集: SF6Breaker500kV_Mid(51%)",
          "confidence": 0.51,
          "glrt_2log_lr": 4807.0,
          "persistence": 1.0,
          "lock_residual_px": 1.41,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.43,
          "reflection_prob": 0.481,
          "conformal_group": "clear",
          "depth_m": 11.37,
          "A_phys_cm2": 11.9,
          "L_phys_cm": 4.1,
          "I_eq": 2395.7,
          "severity": null,
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.755,
          "glrt_2log_lr": 6735.2,
          "persistence": 1.0,
          "lock_residual_px": 1.12,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.56,
          "reflection_prob": 0.755,
          "conformal_group": "clear",
          "depth_m": 11.37,
          "A_phys_cm2": 15.1,
          "L_phys_cm": 5.1,
          "I_eq": 2696.2,
          "severity": null,
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.756,
          "glrt_2log_lr": 5630.3,
          "persistence": 0.58,
          "lock_residual_px": 4.3,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.756,
          "conformal_group": "clear",
          "depth_m": 11.19,
          "A_phys_cm2": 24.1,
          "L_phys_cm": 6.1,
          "I_eq": 4919.5,
          "severity": null,
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.814,
          "glrt_2log_lr": 244.7,
          "persistence": 1.0,
          "lock_residual_px": 0.76,
          "modulation_r2": 0.2,
          "rgb_specular_score": 1.0,
          "reflection_prob": 0.814,
          "conformal_group": "clear",
          "depth_m": 16.41,
          "A_phys_cm2": 49.6,
          "L_phys_cm": 13.9,
          "I_eq": 2033.5,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.849,
          "glrt_2log_lr": 876.8,
          "persistence": 0.42,
          "lock_residual_px": 0.28,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.849,
          "conformal_group": "clear",
          "depth_m": 11.25,
          "A_phys_cm2": 6.4,
          "L_phys_cm": 3.4,
          "I_eq": 642.7,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.892,
          "glrt_2log_lr": 276.7,
          "persistence": 0.5,
          "lock_residual_px": 7.7,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.892,
          "conformal_group": "clear",
          "depth_m": 15.05,
          "A_phys_cm2": 11.4,
          "L_phys_cm": 4.6,
          "I_eq": 473.2,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.986,
          "glrt_2log_lr": 86048.4,
          "persistence": 1.0,
          "lock_residual_px": 1.72,
          "modulation_r2": 0.09,
          "rgb_specular_score": 1.0,
          "reflection_prob": 0.986,
          "conformal_group": "clear",
          "depth_m": 9.93,
          "A_phys_cm2": 81.7,
          "L_phys_cm": 23.6,
          "I_eq": 11225.9,
          "severity": null,
          "reposition_plan": null
        }
      ],
      "telemetry": {
        "seq_id": "seq_0101",
        "has_discharge": true,
        "part_name": "#4 SF6Breaker500kV_Mid",
        "part_class": "circuit_breaker",
        "confidence": 0.555,
        "conformal_group": "occluded_risk",
        "conformal_abstain": true,
        "conformal_candidate_names": [
          "#4 circuit_breaker (56%)",
          "#1 post_insulator (39%)"
        ],
        "est_depth_m": 11.35,
        "area_px": 62.0,
        "area_phys_cm2": 66.8,
        "major_axis_cm": 13.4,
        "aspect_ratio": 1.95,
        "i_eq": 9510.6,
        "severity_tier": "中度电晕",
        "modulation_r2": 0.0,
        "lock_residual_px": 2.8,
        "glrt_2log_lr": 16429.3,
        "persistence": 1.0,
        "discharge_mode": "solar_glint",
        "trend_label": "none",
        "flashover_warning": "正常",
        "escalation_index": 0.0,
        "arc_length_cm_max": 19.6,
        "i_eq_max": 11018.0,
        "trend_slopes": {
          "saturation_frames": 12.0,
          "arc_length_cm_max": 19.593,
          "arc_length_cm_mean": 18.857,
          "length_slope_cm_s": 0.118,
          "area_slope_cm2_s": -2.569,
          "log_intensity_slope_per_s": -0.219,
          "length_growth_ratio": 0.987,
          "area_growth_ratio": 0.964,
          "intensity_growth_ratio": 0.916,
          "blue_white_score_dn": 0.0
        },
        "reposition_plan": null
      },
      "mode_classifier": {
        "predicted_class": "solar_glint",
        "predicted_trend": "none",
        "warning_level": "正常",
        "escalation_index": 0.0,
        "features": {
          "source": "phys_point",
          "frames_observed": 12,
          "frame_count": 12,
          "modulation_r2": 0.0868001019093145,
          "legacy_modulation_r2": 0.0868001019093145,
          "log_modulation_r2": null,
          "L_phys_cm": {
            "mean": 18.857262160190363,
            "max": 19.593123579993613,
            "median": 19.03205930184845,
            "ratio": 0.9868203235236709,
            "slope": 0.1175854967807825,
            "fitted_change": 0.002265371364661845
          },
          "A_phys_cm2": {
            "mean": 73.87437707935999,
            "max": 84.30253643598606,
            "median": 73.83182226897652,
            "ratio": 0.9636225837900784,
            "slope": -2.568572847707582,
            "fitted_change": -0.012756153311892275
          },
          "I_eq": {
            "mean": 9337.620034866344,
            "max": 11018.024304581782,
            "median": 9287.275497041206,
            "ratio": 0.9158486881742517,
            "slope": -0.2185019023754731,
            "fitted_change": -0.08011736420434012
          },
          "aspect_ratio": {
            "mean": 3.6383940777534023,
            "max": 4.071528227729759,
            "median": 3.711284540251513,
            "ratio": 1.0090398620073853,
            "slope": 0.2995759334777309,
            "fitted_change": 0.02959743661540716
          },
          "blue_white_contrast_dn": {
            "mean": 0.6641735434532166,
            "max": 3.162121057510376,
            "median": 0.0,
            "ratio": 962545.3948974609,
            "slope": 0.0,
            "fitted_change": 0.0
          },
          "blue_white_fraction": {
            "mean": 0.3331301081229797,
            "max": 0.4,
            "median": 0.3190058479532164,
            "ratio": 0.9393398751115074,
            "slope": -0.07355389096962137,
            "fitted_change": -0.08454315240687917
          },
          "part_axis_alignment": {
            "mean": 0.9989688171232464,
            "max": 0.9999686523791713,
            "median": 0.9989433948393125,
            "ratio": 0.9990257071290642,
            "slope": -0.00034277486237799254,
            "fitted_change": -0.00012581705515504326
          },
          "median_depth_m": 9.930339336395264,
          "saturation_frames": 12,
          "arc_length_cm_max": 19.593123579993613,
          "arc_length_cm_mean": 18.857262160190363,
          "I_eq_max": 11018.024304581782,
          "I_eq_mean": 9337.620034866344,
          "length_slope_cm_s": 0.1175854967807825,
          "area_slope_cm2_s": -2.568572847707582,
          "log_intensity_slope_per_s": -0.2185019023754731,
          "length_growth_ratio": 0.9868203235236709,
          "area_growth_ratio": 0.9636225837900784,
          "intensity_growth_ratio": 0.9158486881742517,
          "blue_white_score_dn": 0.0,
          "phys_discharge_probability": 0.013539594773747776,
          "point_evidence": 0.0,
          "has_discharge_evidence": false,
          "daylight_score": 1.0
        }
      },
      "diagnosis_report": {
        "fault_type": "疑似遮挡共形拒识（日光反射干扰，放电证据不足）",
        "risk_level": "一般",
        "risk_code": "minor",
        "health_score": 72,
        "summary_one_liner": "500kV断路器中部疑似日光反射，共形拒识，需侧移复拍确认",
        "physical_evidence": [
          "深度Z=11.35m，物理放电面积A_phys=66.8cm²，长轴13.4cm，形态呈长条状（长宽比1.95）",
          "距离-增益修正等效紫外辐射强度I_eq=9510.6 DN·m²（峰值11018.0），但100Hz交流全波调制拟合度R²=0.0，缺乏工频调制特征",
          "多帧刚体锁定残差r_lock=2.8px，放电模式判定为solar_glint（日光反射），演化斜率长度0.118cm/s、面积-2.569cm²/s、强度-0.219/s，趋势标签none",
          "共形组occluded_risk，拒识标志true，候选部件#4断路器(56%)与#1支柱绝缘子(39%)混淆"
        ],
        "trend_assessment": "放电特征无演化趋势（escalation_index=0.0），长度增长比0.987、面积增长比0.964、强度增长比0.916均未超1，污闪风险预判为正常，当前证据更支持光学干扰而非真实放电。",
        "maintenance_actions": [
          "按机器人换位指令侧移复拍，排除遮挡与日光反射干扰，确认放电源真实位置",
          "若复拍仍无100Hz调制特征，则归档为光学干扰，结合可见光图像复核设备表面状态",
          "加强该间隔紫外巡检频次，关注I_eq与调制特征变化，预防潜在电晕发展"
        ],
        "robot_reposition_cmd": "机器狗向右侧移1.5米，仰角调整至+15°，对#4断路器中部及#1支柱绝缘子区域进行多角度复拍，以消除遮挡并区分日光反射。",
        "generator_meta": {
          "provider": "DeepSeek-V4.1-Flash (Non-Thinking)",
          "model": "deepseek-flash",
          "thinking": "disabled",
          "cached": false,
          "prompt_tokens": 818,
          "completion_tokens": 479,
          "total_tokens": 1297
        }
      },
      "frames": [
        {
          "frame": 0,
          "base": "assets/seq_0101/base_00.jpg",
          "phys": "assets/seq_0101/phys_00.jpg",
          "uv": "assets/seq_0101/uv_00.jpg",
          "depth": "assets/seq_0101/depth_00.jpg",
          "gt": "assets/seq_0101/gt_00.jpg"
        },
        {
          "frame": 1,
          "base": "assets/seq_0101/base_01.jpg",
          "phys": "assets/seq_0101/phys_01.jpg",
          "uv": "assets/seq_0101/uv_01.jpg",
          "depth": "assets/seq_0101/depth_01.jpg",
          "gt": "assets/seq_0101/gt_01.jpg"
        },
        {
          "frame": 2,
          "base": "assets/seq_0101/base_02.jpg",
          "phys": "assets/seq_0101/phys_02.jpg",
          "uv": "assets/seq_0101/uv_02.jpg",
          "depth": "assets/seq_0101/depth_02.jpg",
          "gt": "assets/seq_0101/gt_02.jpg"
        },
        {
          "frame": 3,
          "base": "assets/seq_0101/base_03.jpg",
          "phys": "assets/seq_0101/phys_03.jpg",
          "uv": "assets/seq_0101/uv_03.jpg",
          "depth": "assets/seq_0101/depth_03.jpg",
          "gt": "assets/seq_0101/gt_03.jpg"
        },
        {
          "frame": 4,
          "base": "assets/seq_0101/base_04.jpg",
          "phys": "assets/seq_0101/phys_04.jpg",
          "uv": "assets/seq_0101/uv_04.jpg",
          "depth": "assets/seq_0101/depth_04.jpg",
          "gt": "assets/seq_0101/gt_04.jpg"
        },
        {
          "frame": 5,
          "base": "assets/seq_0101/base_05.jpg",
          "phys": "assets/seq_0101/phys_05.jpg",
          "uv": "assets/seq_0101/uv_05.jpg",
          "depth": "assets/seq_0101/depth_05.jpg",
          "gt": "assets/seq_0101/gt_05.jpg"
        },
        {
          "frame": 6,
          "base": "assets/seq_0101/base_06.jpg",
          "phys": "assets/seq_0101/phys_06.jpg",
          "uv": "assets/seq_0101/uv_06.jpg",
          "depth": "assets/seq_0101/depth_06.jpg",
          "gt": "assets/seq_0101/gt_06.jpg"
        },
        {
          "frame": 7,
          "base": "assets/seq_0101/base_07.jpg",
          "phys": "assets/seq_0101/phys_07.jpg",
          "uv": "assets/seq_0101/uv_07.jpg",
          "depth": "assets/seq_0101/depth_07.jpg",
          "gt": "assets/seq_0101/gt_07.jpg"
        },
        {
          "frame": 8,
          "base": "assets/seq_0101/base_08.jpg",
          "phys": "assets/seq_0101/phys_08.jpg",
          "uv": "assets/seq_0101/uv_08.jpg",
          "depth": "assets/seq_0101/depth_08.jpg",
          "gt": "assets/seq_0101/gt_08.jpg"
        },
        {
          "frame": 9,
          "base": "assets/seq_0101/base_09.jpg",
          "phys": "assets/seq_0101/phys_09.jpg",
          "uv": "assets/seq_0101/uv_09.jpg",
          "depth": "assets/seq_0101/depth_09.jpg",
          "gt": "assets/seq_0101/gt_09.jpg"
        },
        {
          "frame": 10,
          "base": "assets/seq_0101/base_10.jpg",
          "phys": "assets/seq_0101/phys_10.jpg",
          "uv": "assets/seq_0101/uv_10.jpg",
          "depth": "assets/seq_0101/depth_10.jpg",
          "gt": "assets/seq_0101/gt_10.jpg"
        },
        {
          "frame": 11,
          "base": "assets/seq_0101/base_11.jpg",
          "phys": "assets/seq_0101/phys_11.jpg",
          "uv": "assets/seq_0101/uv_11.jpg",
          "depth": "assets/seq_0101/depth_11.jpg",
          "gt": "assets/seq_0101/gt_11.jpg"
        }
      ]
    },
    {
      "seq_id": "seq_0104",
      "group_tag": "cross_station",
      "title": "片场B(500kV开关场)·4：500kV支柱绝缘子沿面污闪急剧恶化",
      "render_tier": "ultra_hd_1280x720_24spp",
      "scenario_type": "flashover_escalation_studio_b",
      "is_night": false,
      "ambient_klux": 58.0,
      "snr_db": 10.2,
      "gain": 1.0,
      "baseline_m": 0.09,
      "fx": 1093.3333333333333,
      "fps": 30.0,
      "gt_event": {
        "target_instance_id": 1,
        "target_class": "post_insulator",
        "target_name": "PostInsulator500kV_Front",
        "target_depth_m": 6.94,
        "mean_occlusion_ratio": 0.0,
        "discharge_type": "flashover_escalation",
        "trend_label": "escalating",
        "arc_lengths_m": [
          0.28,
          0.3606,
          0.4588,
          0.565,
          0.6768,
          0.7929,
          0.9125,
          1.0352,
          1.1606,
          1.2883,
          1.4182,
          1.55
        ]
      },
      "method_stats": {
        "Rodrigues2025_2DBoxNearest": {
          "inference_ms": 186.2,
          "counts": {
            "true": 1,
            "glint": 28,
            "occluded": 0,
            "accepted": 94,
            "abstained": 0,
            "true_detected": 1,
            "glint_false_positive": 3,
            "correct_part": 1,
            "correct_occluded": 0,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 3,
            "unmatched_alarms": 90
          }
        },
        "SingleFrameDirectOverlay": {
          "inference_ms": 151.4,
          "counts": {
            "true": 1,
            "glint": 28,
            "occluded": 0,
            "accepted": 74,
            "abstained": 20,
            "true_detected": 1,
            "glint_false_positive": 3,
            "correct_part": 1,
            "correct_occluded": 0,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 3,
            "unmatched_alarms": 70
          }
        },
        "OtsuMultiFrameAvg": {
          "inference_ms": 1022.1,
          "counts": {
            "true": 1,
            "glint": 28,
            "occluded": 0,
            "accepted": 1285,
            "abstained": 2336,
            "true_detected": 0,
            "glint_false_positive": 16,
            "correct_part": 0,
            "correct_occluded": 0,
            "true_detected_before_abstention": 0,
            "glint_false_positive_before_abstention": 21,
            "unmatched_alarms": 1269
          }
        },
        "PhysAttrib": {
          "inference_ms": 3152.5,
          "counts": {
            "true": 1,
            "glint": 28,
            "occluded": 0,
            "accepted": 0,
            "abstained": 3,
            "true_detected": 0,
            "glint_false_positive": 0,
            "correct_part": 0,
            "correct_occluded": 0,
            "true_detected_before_abstention": 0,
            "glint_false_positive_before_abstention": 0,
            "unmatched_alarms": 0
          }
        }
      },
      "top_phys_candidates": [
        {
          "is_true_discharge": false,
          "abstain": true,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.587,
          "glrt_2log_lr": 342.6,
          "persistence": 0.67,
          "lock_residual_px": 9.54,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.587,
          "conformal_group": "clear",
          "depth_m": 11.72,
          "A_phys_cm2": 10.3,
          "L_phys_cm": 3.7,
          "I_eq": 889.4,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.789,
          "glrt_2log_lr": 229.3,
          "persistence": 0.58,
          "lock_residual_px": 6.24,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.789,
          "conformal_group": "clear",
          "depth_m": 11.72,
          "A_phys_cm2": 8.0,
          "L_phys_cm": 4.1,
          "I_eq": 490.4,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.944,
          "glrt_2log_lr": 890.4,
          "persistence": 0.33,
          "lock_residual_px": 0.32,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.944,
          "conformal_group": "clear",
          "depth_m": 11.9,
          "A_phys_cm2": 47.4,
          "L_phys_cm": 8.1,
          "I_eq": 4465.7,
          "severity": null,
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.973,
          "glrt_2log_lr": 665.3,
          "persistence": 0.42,
          "lock_residual_px": 8.69,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.973,
          "conformal_group": "clear",
          "depth_m": 11.92,
          "A_phys_cm2": 23.8,
          "L_phys_cm": 5.8,
          "I_eq": 4442.4,
          "severity": null,
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.989,
          "glrt_2log_lr": 456.7,
          "persistence": 0.33,
          "lock_residual_px": 7.84,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.989,
          "conformal_group": "clear",
          "depth_m": 11.79,
          "A_phys_cm2": 7.0,
          "L_phys_cm": 3.6,
          "I_eq": 766.4,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 1.0,
          "glrt_2log_lr": 694.5,
          "persistence": 0.25,
          "lock_residual_px": 0.43,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.98,
          "reflection_prob": 1.0,
          "conformal_group": "clear",
          "depth_m": 13.46,
          "A_phys_cm2": 13.6,
          "L_phys_cm": 4.3,
          "I_eq": 3225.4,
          "severity": null,
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 1.0,
          "glrt_2log_lr": 308.1,
          "persistence": 0.58,
          "lock_residual_px": 10.19,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.98,
          "reflection_prob": 1.0,
          "conformal_group": "occluded_risk",
          "depth_m": 16.42,
          "A_phys_cm2": 74.5,
          "L_phys_cm": 20.3,
          "I_eq": 2128.0,
          "severity": "轻度电晕",
          "reposition_plan": {
            "direction": "左移",
            "delta_x_m": 0.7586820375268507,
            "delta_pitch_deg": 16.103516551504494,
            "front_depth_m": 9.12741756439209,
            "target_depth_m": 16.26572608947754,
            "geometry_only": true,
            "target_hypothesis": 10,
            "foreground_instance_id": 8
          }
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 1.0,
          "glrt_2log_lr": 660.3,
          "persistence": 0.58,
          "lock_residual_px": 5.07,
          "modulation_r2": 0.0,
          "rgb_specular_score": 1.0,
          "reflection_prob": 1.0,
          "conformal_group": "clear",
          "depth_m": 6.54,
          "A_phys_cm2": 16.1,
          "L_phys_cm": 10.1,
          "I_eq": 787.4,
          "severity": "轻度电晕",
          "reposition_plan": null
        }
      ],
      "telemetry": {
        "seq_id": "seq_0104",
        "has_discharge": true,
        "part_name": "#1 PostInsulator500kV_Front",
        "part_class": "post_insulator",
        "confidence": 0.94,
        "conformal_group": "clear",
        "conformal_abstain": false,
        "conformal_candidate_names": [
          "#1 post_insulator (95%)"
        ],
        "est_depth_m": 6.9,
        "area_px": null,
        "area_phys_cm2": 1002.0,
        "major_axis_cm": 190.2,
        "aspect_ratio": 5.43,
        "i_eq": 34497.5,
        "severity_tier": "危急污闪前兆",
        "modulation_r2": 0.87,
        "lock_residual_px": null,
        "glrt_2log_lr": 473.1,
        "persistence": 1.0,
        "discharge_mode": "flashover_risk",
        "trend_label": "escalating",
        "flashover_warning": "危急",
        "escalation_index": 1.63,
        "arc_length_cm_max": 190.2,
        "i_eq_max": 140006.5,
        "trend_slopes": {
          "saturation_frames": 4.0,
          "arc_length_cm_max": 190.213,
          "arc_length_cm_mean": 110.842,
          "length_slope_cm_s": 406.088,
          "area_slope_cm2_s": 4450.454,
          "log_intensity_slope_per_s": 8.038,
          "length_growth_ratio": 2.249,
          "area_growth_ratio": 2.571,
          "intensity_growth_ratio": 4.13,
          "blue_white_score_dn": 1.432
        },
        "reposition_plan": null
      },
      "mode_classifier": {
        "predicted_class": "flashover_risk",
        "predicted_trend": "escalating",
        "warning_level": "危急",
        "escalation_index": 1.6285996838871963,
        "features": {
          "source": "uv_footprint",
          "frames_observed": 12,
          "frame_count": 12,
          "modulation_r2": 0.8725481086900102,
          "legacy_modulation_r2": 0.0,
          "log_modulation_r2": 0.8725481086900102,
          "L_phys_cm": {
            "mean": 110.84199023843684,
            "max": 190.21336581978122,
            "median": 108.6530788540826,
            "ratio": 2.2494302631720684,
            "slope": 406.0875224386359,
            "fitted_change": 1.3704053285730247
          },
          "A_phys_cm2": {
            "mean": 1074.4269396321422,
            "max": 2089.5711410367635,
            "median": 1001.9854338183152,
            "ratio": 2.570626093650037,
            "slope": 4450.454074843864,
            "fitted_change": 1.6285996838871963
          },
          "I_eq": {
            "mean": 44332.74453989504,
            "max": 140006.50819284,
            "median": 34497.476667466966,
            "ratio": 4.129543163849595,
            "slope": 8.03836419289609,
            "fitted_change": 2.9474002040618994
          },
          "aspect_ratio": {
            "mean": 6.0133583343740185,
            "max": 10.067185305768412,
            "median": 5.43483096849992,
            "ratio": 1.684735418495393,
            "slope": 19.072486636470508,
            "fitted_change": 1.286745648681951
          },
          "blue_white_contrast_dn": {
            "mean": 2.15851166844368,
            "max": 7.136808395385742,
            "median": 1.4318274855613708,
            "ratio": 0.4915776911213422,
            "slope": -5.606239438056946,
            "fitted_change": -1.4356625696995944
          },
          "blue_white_fraction": {
            "mean": 0.17092482454722047,
            "max": 0.7529923830250272,
            "median": 0.11256946339207217,
            "ratio": 0.5007119578073681,
            "slope": -0.36244611112751396,
            "fitted_change": -1.1805768936692043
          },
          "part_axis_alignment": {
            "mean": 0.994596544350547,
            "max": 0.9997609831166528,
            "median": 0.9968090435549095,
            "ratio": 0.9988205931134922,
            "slope": -0.002521038961353593,
            "fitted_change": -0.0009273400542191184
          },
          "median_depth_m": 6.899740934371948,
          "saturation_frames": 4,
          "arc_length_cm_max": 190.21336581978122,
          "arc_length_cm_mean": 110.84199023843684,
          "I_eq_max": 140006.50819284,
          "I_eq_mean": 44332.74453989504,
          "length_slope_cm_s": 406.0875224386359,
          "area_slope_cm2_s": 4450.454074843864,
          "log_intensity_slope_per_s": 8.03836419289609,
          "length_growth_ratio": 2.2494302631720684,
          "area_growth_ratio": 2.570626093650037,
          "intensity_growth_ratio": 4.129543163849595,
          "blue_white_score_dn": 1.4318274855613708,
          "phys_discharge_probability": null,
          "daylight_score": 1.0,
          "modulation_source": "log_envelope"
        }
      },
      "diagnosis_report": {
        "fault_type": "500kV支柱绝缘子危急污闪前兆放电",
        "risk_level": "危急",
        "risk_code": "critical",
        "health_score": 18,
        "summary_one_liner": "#1 PostInsulator500kV_Front 危急污闪前兆，等效辐射强度34497.5，放电长度190.2cm，趋势升级",
        "physical_evidence": [
          "距离-增益修正等效紫外辐射强度 I_eq=34497.5 DN·m²，峰值 I_eq_max=140006.5 DN·m²，远超危急阈值",
          "放电通道物理长度 arc_length_cm_max=190.2 cm，物理放电面积 A_phys=1002.0 cm²，长径比 5.43，呈贯穿性放电特征",
          "100Hz交流全波调制拟合度 modulation_r2=0.87，持续存在 persistence=1.0，GLRT 检测量 2logLR=473.1，放电信号显著",
          "演化趋势升级：长度斜率 406.088 cm/s，面积斜率 4450.454 cm²/s，对数强度斜率 8.038 /s，增长比 2.249~4.13，escalation_index=1.63"
        ],
        "trend_assessment": "放电呈指数级升级趋势，长度与强度增长比均大于2，已进入污闪前兆阶段，若污秽持续累积或遇潮湿天气，极可能发展为贯穿性闪络。",
        "maintenance_actions": [
          "立即申请将#1主变500kV侧支柱绝缘子停电，进行彻底清扫、检查伞裙破损及增爬裙安装情况",
          "停电前加强紫外双光在线监测，缩短巡检周期至每小时一次，并同步开展污秽度（ESDD/NSDD）取样检测",
          "若无法立即停电，应评估喷涂RTV防污闪涂料或加装辅助伞裙的临时措施，并做好闪络应急预案"
        ],
        "robot_reposition_cmd": "当前无遮挡且共形组为clear，置信度0.94，无需换位；机器人自动归档本次检测数据并持续跟踪。",
        "generator_meta": {
          "provider": "DeepSeek-V4.1-Flash (Non-Thinking)",
          "model": "deepseek-flash",
          "thinking": "disabled",
          "cached": false,
          "prompt_tokens": 803,
          "completion_tokens": 479,
          "total_tokens": 1282
        }
      },
      "frames": [
        {
          "frame": 0,
          "base": "assets/seq_0104/base_00.jpg",
          "phys": "assets/seq_0104/phys_00.jpg",
          "uv": "assets/seq_0104/uv_00.jpg",
          "depth": "assets/seq_0104/depth_00.jpg",
          "gt": "assets/seq_0104/gt_00.jpg"
        },
        {
          "frame": 1,
          "base": "assets/seq_0104/base_01.jpg",
          "phys": "assets/seq_0104/phys_01.jpg",
          "uv": "assets/seq_0104/uv_01.jpg",
          "depth": "assets/seq_0104/depth_01.jpg",
          "gt": "assets/seq_0104/gt_01.jpg"
        },
        {
          "frame": 2,
          "base": "assets/seq_0104/base_02.jpg",
          "phys": "assets/seq_0104/phys_02.jpg",
          "uv": "assets/seq_0104/uv_02.jpg",
          "depth": "assets/seq_0104/depth_02.jpg",
          "gt": "assets/seq_0104/gt_02.jpg"
        },
        {
          "frame": 3,
          "base": "assets/seq_0104/base_03.jpg",
          "phys": "assets/seq_0104/phys_03.jpg",
          "uv": "assets/seq_0104/uv_03.jpg",
          "depth": "assets/seq_0104/depth_03.jpg",
          "gt": "assets/seq_0104/gt_03.jpg"
        },
        {
          "frame": 4,
          "base": "assets/seq_0104/base_04.jpg",
          "phys": "assets/seq_0104/phys_04.jpg",
          "uv": "assets/seq_0104/uv_04.jpg",
          "depth": "assets/seq_0104/depth_04.jpg",
          "gt": "assets/seq_0104/gt_04.jpg"
        },
        {
          "frame": 5,
          "base": "assets/seq_0104/base_05.jpg",
          "phys": "assets/seq_0104/phys_05.jpg",
          "uv": "assets/seq_0104/uv_05.jpg",
          "depth": "assets/seq_0104/depth_05.jpg",
          "gt": "assets/seq_0104/gt_05.jpg"
        },
        {
          "frame": 6,
          "base": "assets/seq_0104/base_06.jpg",
          "phys": "assets/seq_0104/phys_06.jpg",
          "uv": "assets/seq_0104/uv_06.jpg",
          "depth": "assets/seq_0104/depth_06.jpg",
          "gt": "assets/seq_0104/gt_06.jpg"
        },
        {
          "frame": 7,
          "base": "assets/seq_0104/base_07.jpg",
          "phys": "assets/seq_0104/phys_07.jpg",
          "uv": "assets/seq_0104/uv_07.jpg",
          "depth": "assets/seq_0104/depth_07.jpg",
          "gt": "assets/seq_0104/gt_07.jpg"
        },
        {
          "frame": 8,
          "base": "assets/seq_0104/base_08.jpg",
          "phys": "assets/seq_0104/phys_08.jpg",
          "uv": "assets/seq_0104/uv_08.jpg",
          "depth": "assets/seq_0104/depth_08.jpg",
          "gt": "assets/seq_0104/gt_08.jpg"
        },
        {
          "frame": 9,
          "base": "assets/seq_0104/base_09.jpg",
          "phys": "assets/seq_0104/phys_09.jpg",
          "uv": "assets/seq_0104/uv_09.jpg",
          "depth": "assets/seq_0104/depth_09.jpg",
          "gt": "assets/seq_0104/gt_09.jpg"
        },
        {
          "frame": 10,
          "base": "assets/seq_0104/base_10.jpg",
          "phys": "assets/seq_0104/phys_10.jpg",
          "uv": "assets/seq_0104/uv_10.jpg",
          "depth": "assets/seq_0104/depth_10.jpg",
          "gt": "assets/seq_0104/gt_10.jpg"
        },
        {
          "frame": 11,
          "base": "assets/seq_0104/base_11.jpg",
          "phys": "assets/seq_0104/phys_11.jpg",
          "uv": "assets/seq_0104/uv_11.jpg",
          "depth": "assets/seq_0104/depth_11.jpg",
          "gt": "assets/seq_0104/gt_11.jpg"
        }
      ]
    },
    {
      "seq_id": "seq_0201",
      "group_tag": "cross_station",
      "title": "片场C(紧凑型GIS套管区)·1：低仰角逆光电缆终端半遮挡GIS套管弱电晕",
      "render_tier": "ultra_hd_1280x720_24spp",
      "scenario_type": "occluded_weak_corona_with_glint",
      "is_night": false,
      "ambient_klux": 74.0,
      "snr_db": 4.6,
      "gain": 1.0,
      "baseline_m": 0.09,
      "fx": 1093.3333333333333,
      "fps": 30.0,
      "gt_event": {
        "target_instance_id": 2,
        "target_class": "gis_bushing",
        "target_name": "GISBushing_Phase2",
        "target_depth_m": 9.5,
        "mean_occlusion_ratio": 0.51,
        "discharge_type": "occluded_weak_corona",
        "trend_label": null,
        "arc_lengths_m": null
      },
      "method_stats": {
        "Rodrigues2025_2DBoxNearest": {
          "inference_ms": 168.3,
          "counts": {
            "true": 1,
            "glint": 60,
            "occluded": 1,
            "accepted": 91,
            "abstained": 0,
            "true_detected": 1,
            "glint_false_positive": 0,
            "correct_part": 0,
            "correct_occluded": 0,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 0,
            "unmatched_alarms": 90
          }
        },
        "SingleFrameDirectOverlay": {
          "inference_ms": 175.2,
          "counts": {
            "true": 1,
            "glint": 60,
            "occluded": 1,
            "accepted": 23,
            "abstained": 68,
            "true_detected": 1,
            "glint_false_positive": 0,
            "correct_part": 0,
            "correct_occluded": 0,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 0,
            "unmatched_alarms": 22
          }
        },
        "OtsuMultiFrameAvg": {
          "inference_ms": 91.1,
          "counts": {
            "true": 1,
            "glint": 60,
            "occluded": 1,
            "accepted": 6,
            "abstained": 8,
            "true_detected": 1,
            "glint_false_positive": 5,
            "correct_part": 0,
            "correct_occluded": 0,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 11,
            "unmatched_alarms": 0
          }
        },
        "PhysAttrib": {
          "inference_ms": 2398.6,
          "counts": {
            "true": 1,
            "glint": 60,
            "occluded": 1,
            "accepted": 0,
            "abstained": 8,
            "true_detected": 0,
            "glint_false_positive": 0,
            "correct_part": 0,
            "correct_occluded": 0,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 3,
            "unmatched_alarms": 0
          }
        }
      },
      "top_phys_candidates": [
        {
          "is_true_discharge": true,
          "abstain": true,
          "pred_instance_id": null,
          "part_name": "复拍候选集: CableTermination_Ph2(57%) / GISBushing_Phase2(18%)",
          "confidence": 0.574,
          "glrt_2log_lr": 18053.9,
          "persistence": 1.0,
          "lock_residual_px": 1.77,
          "modulation_r2": 0.43,
          "rgb_specular_score": 0.26,
          "reflection_prob": 0.084,
          "conformal_group": "clear",
          "depth_m": 5.84,
          "A_phys_cm2": 20.6,
          "L_phys_cm": 7.0,
          "I_eq": 2260.2,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": true,
          "abstain": true,
          "pred_instance_id": null,
          "part_name": "复拍候选集: CableTermination_Ph1(15%)",
          "confidence": 0.497,
          "glrt_2log_lr": 2533.2,
          "persistence": 1.0,
          "lock_residual_px": 6.29,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.354,
          "conformal_group": "clear",
          "depth_m": 5.98,
          "A_phys_cm2": 47.0,
          "L_phys_cm": 13.2,
          "I_eq": 1614.0,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.861,
          "glrt_2log_lr": 480.4,
          "persistence": 0.42,
          "lock_residual_px": 0.58,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.861,
          "conformal_group": "clear",
          "depth_m": 9.29,
          "A_phys_cm2": 3.6,
          "L_phys_cm": 2.4,
          "I_eq": 466.4,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.973,
          "glrt_2log_lr": 326.9,
          "persistence": 0.42,
          "lock_residual_px": 8.46,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.973,
          "conformal_group": "clear",
          "depth_m": 9.64,
          "A_phys_cm2": 3.1,
          "L_phys_cm": 2.0,
          "I_eq": 287.8,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": true,
          "abstain": true,
          "pred_instance_id": null,
          "part_name": "复拍候选集: ArresterGIS_Left(2%) / CableTermination_Ph1(1%)",
          "confidence": 0.536,
          "glrt_2log_lr": 5160.8,
          "persistence": 1.0,
          "lock_residual_px": 6.01,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.43,
          "conformal_group": "clear",
          "depth_m": 7.7,
          "A_phys_cm2": 77.9,
          "L_phys_cm": 16.4,
          "I_eq": 3425.6,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.962,
          "glrt_2log_lr": 4309.3,
          "persistence": 1.0,
          "lock_residual_px": 3.21,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.69,
          "reflection_prob": 0.962,
          "conformal_group": "clear",
          "depth_m": 7.34,
          "A_phys_cm2": 63.6,
          "L_phys_cm": 12.4,
          "I_eq": 2272.6,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.967,
          "glrt_2log_lr": 60.7,
          "persistence": 0.42,
          "lock_residual_px": 6.54,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.967,
          "conformal_group": "occluded_risk",
          "depth_m": 10.03,
          "A_phys_cm2": 5.0,
          "L_phys_cm": 3.7,
          "I_eq": 157.3,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 1.0,
          "glrt_2log_lr": 50.0,
          "persistence": 0.17,
          "lock_residual_px": 1.59,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.92,
          "reflection_prob": 1.0,
          "conformal_group": "clear",
          "depth_m": 9.62,
          "A_phys_cm2": 4.6,
          "L_phys_cm": 2.9,
          "I_eq": 741.3,
          "severity": null,
          "reposition_plan": null
        }
      ],
      "telemetry": {
        "seq_id": "seq_0201",
        "has_discharge": true,
        "part_name": "#1 CableTermination_Ph2",
        "part_class": "cable_termination",
        "confidence": 0.574,
        "conformal_group": "clear",
        "conformal_abstain": true,
        "conformal_candidate_names": [
          "#1 cable_termination (57%)",
          "#2 gis_bushing (18%)"
        ],
        "est_depth_m": 5.84,
        "area_px": 72.0,
        "area_phys_cm2": 20.6,
        "major_axis_cm": 7.0,
        "aspect_ratio": 1.69,
        "i_eq": 2260.2,
        "severity_tier": "轻度电晕",
        "modulation_r2": 0.43,
        "lock_residual_px": 1.77,
        "glrt_2log_lr": 18053.9,
        "persistence": 1.0,
        "discharge_mode": "solar_glint",
        "trend_label": "none",
        "flashover_warning": "正常",
        "escalation_index": 0.0,
        "arc_length_cm_max": null,
        "i_eq_max": null,
        "trend_slopes": {
          "saturation_frames": 3.0
        },
        "reposition_plan": null
      },
      "mode_classifier": {
        "predicted_class": "solar_glint",
        "predicted_trend": "none",
        "warning_level": "正常",
        "escalation_index": 0.0,
        "features": {
          "source": "phys_point",
          "frames_observed": 12,
          "frame_count": 12,
          "modulation_r2": 0.0,
          "legacy_modulation_r2": 0.0,
          "log_modulation_r2": null,
          "L_phys_cm": {
            "mean": null,
            "max": null,
            "median": null,
            "ratio": null,
            "slope": null,
            "fitted_change": null
          },
          "A_phys_cm2": {
            "mean": null,
            "max": null,
            "median": null,
            "ratio": null,
            "slope": null,
            "fitted_change": null
          },
          "I_eq": {
            "mean": null,
            "max": null,
            "median": null,
            "ratio": null,
            "slope": null,
            "fitted_change": null
          },
          "aspect_ratio": {
            "mean": 1.7270587705043472,
            "max": 1.9019904007545212,
            "median": 1.750733506120148,
            "ratio": 1.065201760735137,
            "slope": 0.3534554937513933,
            "fitted_change": 0.07402631368840101
          },
          "blue_white_contrast_dn": {
            "mean": null,
            "max": null,
            "median": null,
            "ratio": null,
            "slope": null,
            "fitted_change": null
          },
          "blue_white_fraction": {
            "mean": null,
            "max": null,
            "median": null,
            "ratio": null,
            "slope": null,
            "fitted_change": null
          },
          "part_axis_alignment": {
            "mean": null,
            "max": null,
            "median": null,
            "ratio": null,
            "slope": null,
            "fitted_change": null
          },
          "median_depth_m": null,
          "saturation_frames": 3,
          "arc_length_cm_max": null,
          "arc_length_cm_mean": null,
          "I_eq_max": null,
          "I_eq_mean": null,
          "length_slope_cm_s": null,
          "area_slope_cm2_s": null,
          "log_intensity_slope_per_s": null,
          "length_growth_ratio": null,
          "area_growth_ratio": null,
          "intensity_growth_ratio": null,
          "blue_white_score_dn": null,
          "phys_discharge_probability": 0.5338782730867541,
          "point_evidence": 0.0,
          "has_discharge_evidence": false,
          "daylight_score": 1.0
        }
      },
      "diagnosis_report": {
        "fault_type": "疑似日光辉光干扰（电缆终端Ph2，共形拒识）",
        "risk_level": "正常",
        "risk_code": "normal",
        "health_score": 88,
        "summary_one_liner": "#1电缆终端Ph2检出疑似日光辉光，共形拒识，暂判无放电",
        "physical_evidence": [
          "深度Z=5.84m，物理放电面积A_phys=20.6cm²，主通道长度major_axis_cm=7.0cm，形态呈面状而非线状",
          "距离-增益修正等效紫外辐射强度I_eq=2260.2，但100Hz交流全波调制拟合度R²=0.43，缺乏工频调制特征",
          "多帧刚体锁定残差lock_residual_px=1.77px，GLRT 2logLR=18053.9，discharge_mode=solar_glint，符合太阳光反射干扰特征",
          "演化斜率trend_slopes.saturation_frames=3.0，escalation_index=0.0，无放电增长趋势"
        ],
        "trend_assessment": "当前无放电演化趋势，escalation_index=0.0，saturation_frames=3.0提示信号饱和但非放电增长；污闪风险预判为正常，需排除日照角度干扰后复测确认。",
        "maintenance_actions": [
          "调整巡检时段避开正午强日照反射角，或加装遮光罩后对#1电缆终端Ph2复测紫外与可见光通道",
          "按Q/GDW 11486执行电缆终端外观检查，重点核查应力锥、绝缘表面污秽与受潮痕迹，并记录环境湿度",
          "将本次共形拒识样本归入日光辉光误报库，持续跟踪同位置多时段调制R²与I_eq变化"
        ],
        "robot_reposition_cmd": "存在共形拒识（置信度0.574，候选含#2 GIS套管18%），指令机器狗向Ph2侧向平移1.5m、仰角抬升10°复拍，避开日照镜面反射方向，采集≥5帧后重新计算调制R²与锁定残差。",
        "generator_meta": {
          "provider": "DeepSeek-V4.1-Flash (Non-Thinking)",
          "model": "deepseek-flash",
          "thinking": "disabled",
          "cached": false,
          "prompt_tokens": 708,
          "completion_tokens": 457,
          "total_tokens": 1165
        }
      },
      "frames": [
        {
          "frame": 0,
          "base": "assets/seq_0201/base_00.jpg",
          "phys": "assets/seq_0201/phys_00.jpg",
          "uv": "assets/seq_0201/uv_00.jpg",
          "depth": "assets/seq_0201/depth_00.jpg",
          "gt": "assets/seq_0201/gt_00.jpg"
        },
        {
          "frame": 1,
          "base": "assets/seq_0201/base_01.jpg",
          "phys": "assets/seq_0201/phys_01.jpg",
          "uv": "assets/seq_0201/uv_01.jpg",
          "depth": "assets/seq_0201/depth_01.jpg",
          "gt": "assets/seq_0201/gt_01.jpg"
        },
        {
          "frame": 2,
          "base": "assets/seq_0201/base_02.jpg",
          "phys": "assets/seq_0201/phys_02.jpg",
          "uv": "assets/seq_0201/uv_02.jpg",
          "depth": "assets/seq_0201/depth_02.jpg",
          "gt": "assets/seq_0201/gt_02.jpg"
        },
        {
          "frame": 3,
          "base": "assets/seq_0201/base_03.jpg",
          "phys": "assets/seq_0201/phys_03.jpg",
          "uv": "assets/seq_0201/uv_03.jpg",
          "depth": "assets/seq_0201/depth_03.jpg",
          "gt": "assets/seq_0201/gt_03.jpg"
        },
        {
          "frame": 4,
          "base": "assets/seq_0201/base_04.jpg",
          "phys": "assets/seq_0201/phys_04.jpg",
          "uv": "assets/seq_0201/uv_04.jpg",
          "depth": "assets/seq_0201/depth_04.jpg",
          "gt": "assets/seq_0201/gt_04.jpg"
        },
        {
          "frame": 5,
          "base": "assets/seq_0201/base_05.jpg",
          "phys": "assets/seq_0201/phys_05.jpg",
          "uv": "assets/seq_0201/uv_05.jpg",
          "depth": "assets/seq_0201/depth_05.jpg",
          "gt": "assets/seq_0201/gt_05.jpg"
        },
        {
          "frame": 6,
          "base": "assets/seq_0201/base_06.jpg",
          "phys": "assets/seq_0201/phys_06.jpg",
          "uv": "assets/seq_0201/uv_06.jpg",
          "depth": "assets/seq_0201/depth_06.jpg",
          "gt": "assets/seq_0201/gt_06.jpg"
        },
        {
          "frame": 7,
          "base": "assets/seq_0201/base_07.jpg",
          "phys": "assets/seq_0201/phys_07.jpg",
          "uv": "assets/seq_0201/uv_07.jpg",
          "depth": "assets/seq_0201/depth_07.jpg",
          "gt": "assets/seq_0201/gt_07.jpg"
        },
        {
          "frame": 8,
          "base": "assets/seq_0201/base_08.jpg",
          "phys": "assets/seq_0201/phys_08.jpg",
          "uv": "assets/seq_0201/uv_08.jpg",
          "depth": "assets/seq_0201/depth_08.jpg",
          "gt": "assets/seq_0201/gt_08.jpg"
        },
        {
          "frame": 9,
          "base": "assets/seq_0201/base_09.jpg",
          "phys": "assets/seq_0201/phys_09.jpg",
          "uv": "assets/seq_0201/uv_09.jpg",
          "depth": "assets/seq_0201/depth_09.jpg",
          "gt": "assets/seq_0201/gt_09.jpg"
        },
        {
          "frame": 10,
          "base": "assets/seq_0201/base_10.jpg",
          "phys": "assets/seq_0201/phys_10.jpg",
          "uv": "assets/seq_0201/uv_10.jpg",
          "depth": "assets/seq_0201/depth_10.jpg",
          "gt": "assets/seq_0201/gt_10.jpg"
        },
        {
          "frame": 11,
          "base": "assets/seq_0201/base_11.jpg",
          "phys": "assets/seq_0201/phys_11.jpg",
          "uv": "assets/seq_0201/uv_11.jpg",
          "depth": "assets/seq_0201/depth_11.jpg",
          "gt": "assets/seq_0201/gt_11.jpg"
        }
      ]
    },
    {
      "seq_id": "seq_0205",
      "group_tag": "cross_station",
      "title": "片场C(紧凑型GIS套管区)·5：GIS户外套管沿面污闪快速恶化（危急）",
      "render_tier": "ultra_hd_1280x720_24spp",
      "scenario_type": "flashover_escalation_studio_c",
      "is_night": false,
      "ambient_klux": 55.0,
      "snr_db": 10.4,
      "gain": 1.0,
      "baseline_m": 0.09,
      "fx": 1093.3333333333333,
      "fps": 30.0,
      "gt_event": {
        "target_instance_id": 2,
        "target_class": "gis_bushing",
        "target_name": "GISBushing_Phase2",
        "target_depth_m": 9.35,
        "mean_occlusion_ratio": 0.0,
        "discharge_type": "flashover_escalation",
        "trend_label": "escalating",
        "arc_lengths_m": [
          0.26,
          0.3399,
          0.4374,
          0.5428,
          0.6537,
          0.7688,
          0.8875,
          1.0093,
          1.1336,
          1.2603,
          1.3892,
          1.52
        ]
      },
      "method_stats": {
        "Rodrigues2025_2DBoxNearest": {
          "inference_ms": 188.9,
          "counts": {
            "true": 1,
            "glint": 52,
            "occluded": 0,
            "accepted": 59,
            "abstained": 0,
            "true_detected": 1,
            "glint_false_positive": 10,
            "correct_part": 1,
            "correct_occluded": 0,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 10,
            "unmatched_alarms": 48
          }
        },
        "SingleFrameDirectOverlay": {
          "inference_ms": 95.3,
          "counts": {
            "true": 1,
            "glint": 52,
            "occluded": 0,
            "accepted": 17,
            "abstained": 42,
            "true_detected": 1,
            "glint_false_positive": 10,
            "correct_part": 1,
            "correct_occluded": 0,
            "true_detected_before_abstention": 1,
            "glint_false_positive_before_abstention": 10,
            "unmatched_alarms": 6
          }
        },
        "OtsuMultiFrameAvg": {
          "inference_ms": 51.0,
          "counts": {
            "true": 1,
            "glint": 52,
            "occluded": 0,
            "accepted": 17,
            "abstained": 9,
            "true_detected": 0,
            "glint_false_positive": 12,
            "correct_part": 0,
            "correct_occluded": 0,
            "true_detected_before_abstention": 0,
            "glint_false_positive_before_abstention": 13,
            "unmatched_alarms": 5
          }
        },
        "PhysAttrib": {
          "inference_ms": 2080.1,
          "counts": {
            "true": 1,
            "glint": 52,
            "occluded": 0,
            "accepted": 2,
            "abstained": 0,
            "true_detected": 0,
            "glint_false_positive": 2,
            "correct_part": 0,
            "correct_occluded": 0,
            "true_detected_before_abstention": 0,
            "glint_false_positive_before_abstention": 2,
            "unmatched_alarms": 0
          }
        }
      },
      "top_phys_candidates": [
        {
          "is_true_discharge": true,
          "abstain": false,
          "pred_instance_id": 2,
          "part_name": "GISBushing_Phase2",
          "confidence": 0.886,
          "glrt_2log_lr": 25043.7,
          "persistence": 1.0,
          "lock_residual_px": 3.66,
          "modulation_r2": 0.62,
          "rgb_specular_score": 1.0,
          "reflection_prob": 0.046,
          "conformal_group": "clear",
          "depth_m": 9.25,
          "A_phys_cm2": 159.5,
          "L_phys_cm": 20.1,
          "I_eq": 12014.5,
          "severity": null,
          "reposition_plan": null
        },
        {
          "is_true_discharge": true,
          "abstain": false,
          "pred_instance_id": 2,
          "part_name": "GISBushing_Phase2",
          "confidence": 0.747,
          "glrt_2log_lr": 18494.5,
          "persistence": 1.0,
          "lock_residual_px": 0.57,
          "modulation_r2": 0.38,
          "rgb_specular_score": 1.0,
          "reflection_prob": 0.239,
          "conformal_group": "clear",
          "depth_m": 8.96,
          "A_phys_cm2": 8.7,
          "L_phys_cm": 3.7,
          "I_eq": 1632.3,
          "severity": null,
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 0.96,
          "glrt_2log_lr": 294.0,
          "persistence": 0.33,
          "lock_residual_px": 1.07,
          "modulation_r2": 0.0,
          "rgb_specular_score": 0.0,
          "reflection_prob": 0.96,
          "conformal_group": "clear",
          "depth_m": 7.4,
          "A_phys_cm2": 1.8,
          "L_phys_cm": 1.6,
          "I_eq": 257.4,
          "severity": null,
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 1.0,
          "glrt_2log_lr": 189.4,
          "persistence": 0.33,
          "lock_residual_px": 4.28,
          "modulation_r2": 0.0,
          "rgb_specular_score": 1.0,
          "reflection_prob": 1.0,
          "conformal_group": "clear",
          "depth_m": 7.57,
          "A_phys_cm2": 2.4,
          "L_phys_cm": 2.3,
          "I_eq": 258.6,
          "severity": null,
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 1.0,
          "glrt_2log_lr": 503.6,
          "persistence": 0.25,
          "lock_residual_px": null,
          "modulation_r2": 0.0,
          "rgb_specular_score": 1.0,
          "reflection_prob": 1.0,
          "conformal_group": "clear",
          "depth_m": 5.85,
          "A_phys_cm2": 1.7,
          "L_phys_cm": 1.9,
          "I_eq": 154.9,
          "severity": "轻度电晕",
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 1.0,
          "glrt_2log_lr": 706.6,
          "persistence": 0.25,
          "lock_residual_px": 1.28,
          "modulation_r2": 0.0,
          "rgb_specular_score": 1.0,
          "reflection_prob": 1.0,
          "conformal_group": "clear",
          "depth_m": 8.95,
          "A_phys_cm2": 5.4,
          "L_phys_cm": 3.0,
          "I_eq": 709.9,
          "severity": null,
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 1.0,
          "glrt_2log_lr": 492.9,
          "persistence": 0.5,
          "lock_residual_px": 5.47,
          "modulation_r2": 0.0,
          "rgb_specular_score": 1.0,
          "reflection_prob": 1.0,
          "conformal_group": "clear",
          "depth_m": 7.13,
          "A_phys_cm2": 3.8,
          "L_phys_cm": 2.3,
          "I_eq": 600.9,
          "severity": null,
          "reposition_plan": null
        },
        {
          "is_true_discharge": false,
          "abstain": false,
          "pred_instance_id": null,
          "part_name": "太阳反光 / 背景剔除",
          "confidence": 1.0,
          "glrt_2log_lr": 298.1,
          "persistence": 0.33,
          "lock_residual_px": null,
          "modulation_r2": 0.0,
          "rgb_specular_score": 1.0,
          "reflection_prob": 1.0,
          "conformal_group": "clear",
          "depth_m": 6.71,
          "A_phys_cm2": 1.5,
          "L_phys_cm": 1.9,
          "I_eq": 257.4,
          "severity": null,
          "reposition_plan": null
        }
      ],
      "telemetry": {
        "seq_id": "seq_0205",
        "has_discharge": true,
        "part_name": "#2 GISBushing_Phase2",
        "part_class": "gis_bushing",
        "confidence": 0.94,
        "conformal_group": "clear",
        "conformal_abstain": false,
        "conformal_candidate_names": [
          "#2 gis_bushing (95%)"
        ],
        "est_depth_m": 9.36,
        "area_px": null,
        "area_phys_cm2": 1270.4,
        "major_axis_cm": 188.5,
        "aspect_ratio": 4.9,
        "i_eq": 44763.6,
        "severity_tier": "危急污闪前兆",
        "modulation_r2": 0.98,
        "lock_residual_px": 3.66,
        "glrt_2log_lr": 25043.7,
        "persistence": 1.0,
        "discharge_mode": "flashover_risk",
        "trend_label": "escalating",
        "flashover_warning": "危急",
        "escalation_index": 1.51,
        "arc_length_cm_max": 188.5,
        "i_eq_max": 137128.2,
        "trend_slopes": {
          "saturation_frames": 6.0,
          "arc_length_cm_max": 188.474,
          "arc_length_cm_mean": 109.203,
          "length_slope_cm_s": 426.979,
          "area_slope_cm2_s": 5227.399,
          "log_intensity_slope_per_s": 7.495,
          "length_growth_ratio": 2.359,
          "area_growth_ratio": 2.325,
          "intensity_growth_ratio": 3.968,
          "blue_white_score_dn": 1.464
        },
        "reposition_plan": null
      },
      "mode_classifier": {
        "predicted_class": "flashover_risk",
        "predicted_trend": "escalating",
        "warning_level": "危急",
        "escalation_index": 1.508729373262171,
        "features": {
          "source": "uv_footprint",
          "frames_observed": 12,
          "frame_count": 12,
          "modulation_r2": 0.976737722355386,
          "legacy_modulation_r2": 0.0,
          "log_modulation_r2": 0.976737722355386,
          "L_phys_cm": {
            "mean": 109.20342509461913,
            "max": 188.4737397299364,
            "median": 105.53310639417272,
            "ratio": 2.358641332756009,
            "slope": 426.97879654635244,
            "fitted_change": 1.4835050100983354
          },
          "A_phys_cm2": {
            "mean": 1271.6816898187637,
            "max": 2424.0834175747596,
            "median": 1270.4154265210436,
            "ratio": 2.324877996316933,
            "slope": 5227.399282466422,
            "fitted_change": 1.508729373262171
          },
          "I_eq": {
            "mean": 50526.318074012444,
            "max": 137128.1506838032,
            "median": 44763.57397069149,
            "ratio": 3.9682012346895346,
            "slope": 7.49549148427478,
            "fitted_change": 2.748346877567419
          },
          "aspect_ratio": {
            "mean": 5.218114108753453,
            "max": 9.056542540382567,
            "median": 4.89589792478352,
            "ratio": 2.306179742047812,
            "slope": 19.1852230109979,
            "fitted_change": 1.436831788320071
          },
          "blue_white_contrast_dn": {
            "mean": 2.236908624569575,
            "max": 6.561438083648682,
            "median": 1.4637379050254822,
            "ratio": 0.39596113783377135,
            "slope": -8.714463178600584,
            "fitted_change": -2.182974940060224
          },
          "blue_white_fraction": {
            "mean": 0.1776039208147775,
            "max": 0.6407599309153713,
            "median": 0.11673170551661427,
            "ratio": 0.4286258255887625,
            "slope": -0.657692766781204,
            "fitted_change": -2.065882730138971
          },
          "part_axis_alignment": {
            "mean": 0.9799927832508195,
            "max": 0.998400787221164,
            "median": 0.9935863022641529,
            "ratio": 1.0273355661422907,
            "slope": 0.0413805905433736,
            "fitted_change": 0.015270825659191859
          },
          "median_depth_m": 9.359800815582275,
          "saturation_frames": 6,
          "arc_length_cm_max": 188.4737397299364,
          "arc_length_cm_mean": 109.20342509461913,
          "I_eq_max": 137128.1506838032,
          "I_eq_mean": 50526.318074012444,
          "length_slope_cm_s": 426.97879654635244,
          "area_slope_cm2_s": 5227.399282466422,
          "log_intensity_slope_per_s": 7.49549148427478,
          "length_growth_ratio": 2.358641332756009,
          "area_growth_ratio": 2.324877996316933,
          "intensity_growth_ratio": 3.9682012346895346,
          "blue_white_score_dn": 1.4637379050254822,
          "phys_discharge_probability": null,
          "daylight_score": 1.0,
          "modulation_source": "log_envelope"
        }
      },
      "diagnosis_report": {
        "fault_type": "GIS套管外绝缘污闪前兆放电",
        "risk_level": "危急",
        "risk_code": "critical",
        "health_score": 18,
        "summary_one_liner": "#2 GIS B相套管危急污闪前兆，等效辐射强度44763.6，放电长度188.5cm，趋势升级",
        "physical_evidence": [
          "距离-增益修正等效紫外辐射强度I_eq=44763.6 DN·m²，峰值I_eq_max=137128.2 DN·m²，远超严重阈值",
          "放电通道物理长度arc_length_cm_max=188.5 cm，物理放电面积A_phys=1270.4 cm²，呈长间隙放电特征",
          "100Hz交流全波调制拟合度R²=0.98，多帧刚体锁定残差lock_residual_px=3.66 px，放电信号真实且稳定",
          "演化趋势：长度斜率426.979 cm/s，面积斜率5227.399 cm²/s，对数强度斜率7.495/s，升级指数1.51，持续存在persistence=1.0"
        ],
        "trend_assessment": "放电长度、面积及强度均呈指数级增长，升级指数1.51，处于危急污闪前兆阶段，存在极高污闪击穿风险，需立即处置。",
        "maintenance_actions": [
          "立即申请停电，对#2 GIS B相套管进行停电清扫、检查并更换受损绝缘件，同步开展紫外复测",
          "若无法立即停电，应加强红外测温及紫外连续监测，并做好防污闪应急措施，限制负荷",
          "结合停电开展套管外绝缘RTV喷涂或增爬裙改造，提升防污闪能力"
        ],
        "robot_reposition_cmd": "当前无遮挡且共形置信充分，无需换位，自动留证归档。",
        "generator_meta": {
          "provider": "DeepSeek-V4.1-Flash (Non-Thinking)",
          "model": "deepseek-flash",
          "thinking": "disabled",
          "cached": false,
          "prompt_tokens": 804,
          "completion_tokens": 418,
          "total_tokens": 1222
        }
      },
      "frames": [
        {
          "frame": 0,
          "base": "assets/seq_0205/base_00.jpg",
          "phys": "assets/seq_0205/phys_00.jpg",
          "uv": "assets/seq_0205/uv_00.jpg",
          "depth": "assets/seq_0205/depth_00.jpg",
          "gt": "assets/seq_0205/gt_00.jpg"
        },
        {
          "frame": 1,
          "base": "assets/seq_0205/base_01.jpg",
          "phys": "assets/seq_0205/phys_01.jpg",
          "uv": "assets/seq_0205/uv_01.jpg",
          "depth": "assets/seq_0205/depth_01.jpg",
          "gt": "assets/seq_0205/gt_01.jpg"
        },
        {
          "frame": 2,
          "base": "assets/seq_0205/base_02.jpg",
          "phys": "assets/seq_0205/phys_02.jpg",
          "uv": "assets/seq_0205/uv_02.jpg",
          "depth": "assets/seq_0205/depth_02.jpg",
          "gt": "assets/seq_0205/gt_02.jpg"
        },
        {
          "frame": 3,
          "base": "assets/seq_0205/base_03.jpg",
          "phys": "assets/seq_0205/phys_03.jpg",
          "uv": "assets/seq_0205/uv_03.jpg",
          "depth": "assets/seq_0205/depth_03.jpg",
          "gt": "assets/seq_0205/gt_03.jpg"
        },
        {
          "frame": 4,
          "base": "assets/seq_0205/base_04.jpg",
          "phys": "assets/seq_0205/phys_04.jpg",
          "uv": "assets/seq_0205/uv_04.jpg",
          "depth": "assets/seq_0205/depth_04.jpg",
          "gt": "assets/seq_0205/gt_04.jpg"
        },
        {
          "frame": 5,
          "base": "assets/seq_0205/base_05.jpg",
          "phys": "assets/seq_0205/phys_05.jpg",
          "uv": "assets/seq_0205/uv_05.jpg",
          "depth": "assets/seq_0205/depth_05.jpg",
          "gt": "assets/seq_0205/gt_05.jpg"
        },
        {
          "frame": 6,
          "base": "assets/seq_0205/base_06.jpg",
          "phys": "assets/seq_0205/phys_06.jpg",
          "uv": "assets/seq_0205/uv_06.jpg",
          "depth": "assets/seq_0205/depth_06.jpg",
          "gt": "assets/seq_0205/gt_06.jpg"
        },
        {
          "frame": 7,
          "base": "assets/seq_0205/base_07.jpg",
          "phys": "assets/seq_0205/phys_07.jpg",
          "uv": "assets/seq_0205/uv_07.jpg",
          "depth": "assets/seq_0205/depth_07.jpg",
          "gt": "assets/seq_0205/gt_07.jpg"
        },
        {
          "frame": 8,
          "base": "assets/seq_0205/base_08.jpg",
          "phys": "assets/seq_0205/phys_08.jpg",
          "uv": "assets/seq_0205/uv_08.jpg",
          "depth": "assets/seq_0205/depth_08.jpg",
          "gt": "assets/seq_0205/gt_08.jpg"
        },
        {
          "frame": 9,
          "base": "assets/seq_0205/base_09.jpg",
          "phys": "assets/seq_0205/phys_09.jpg",
          "uv": "assets/seq_0205/uv_09.jpg",
          "depth": "assets/seq_0205/depth_09.jpg",
          "gt": "assets/seq_0205/gt_09.jpg"
        },
        {
          "frame": 10,
          "base": "assets/seq_0205/base_10.jpg",
          "phys": "assets/seq_0205/phys_10.jpg",
          "uv": "assets/seq_0205/uv_10.jpg",
          "depth": "assets/seq_0205/depth_10.jpg",
          "gt": "assets/seq_0205/gt_10.jpg"
        },
        {
          "frame": 11,
          "base": "assets/seq_0205/base_11.jpg",
          "phys": "assets/seq_0205/phys_11.jpg",
          "uv": "assets/seq_0205/uv_11.jpg",
          "depth": "assets/seq_0205/depth_11.jpg",
          "gt": "assets/seq_0205/gt_11.jpg"
        }
      ]
    }
  ]
};
