// JavaScript port of spa/util/FastQSortAlgorithm.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.


/*
 * I (Chon) downloaded this algorithm from a Russian web site.  It seems originally
 * written by James Gosling himself and modified by other developers.  I tested it several times,
 * and very pleased with its performance.  However, it requires further testing!
 *
 *
 * @(#)QSortAlgorithm.java	1.3   29 Feb 1996 James Gosling
 *
 * Copyright (c) 1994-1996 Sun Microsystems, Inc. All Rights Reserved.
 *
 * Permission to use, copy, modify, and distribute this software
 * and its documentation for NON-COMMERCIAL or COMMERCIAL purposes and
 * without fee is hereby granted.
 * Please refer to the file http://www.javasoft.com/copy_trademarks.html
 * for further important copyright and trademark information and to
 * http://www.javasoft.com/licensing.html for further important
 * licensing information for the Java (tm) Technology.
 *
 * SUN MAKES NO REPRESENTATIONS OR WARRANTIES ABOUT THE SUITABILITY OF
 * THE SOFTWARE, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED
 * TO THE IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A
 * PARTICULAR PURPOSE, OR NON-INFRINGEMENT. SUN SHALL NOT BE LIABLE FOR
 * ANY DAMAGES SUFFERED BY LICENSEE AS A RESULT OF USING, MODIFYING OR
 * DISTRIBUTING THIS SOFTWARE OR ITS DERIVATIVES.
 *
 * THIS SOFTWARE IS NOT DESIGNED OR INTENDED FOR USE OR RESALE AS ON-LINE
 * CONTROL EQUIPMENT IN HAZARDOUS ENVIRONMENTS REQUIRING FAIL-SAFE
 * PERFORMANCE, SUCH AS IN THE OPERATION OF NUCLEAR FACILITIES, AIRCRAFT
 * NAVIGATION OR COMMUNICATION SYSTEMS, AIR TRAFFIC CONTROL, DIRECT LIFE
 * SUPPORT MACHINES, OR WEAPONS SYSTEMS, IN WHICH THE FAILURE OF THE
 * SOFTWARE COULD LEAD DIRECTLY TO DEATH, PERSONAL INJURY, OR SEVERE
 * PHYSICAL OR ENVIRONMENTAL DAMAGE ("HIGH RISK ACTIVITIES").  SUN
 * SPECIFICALLY DISCLAIMS ANY EXPRESS OR IMPLIED WARRANTY OF FITNESS FOR
 * HIGH RISK ACTIVITIES.
 */
/**
 * A quick sort algorithm.  Modified for the SPA project.
 *
 * @author James Gosling
 * @author Kevin A. Smith
 * @version 	@(#)QSortAlgorithm.java	1.3, 29 Feb 1996
 *
 * Quick sort algorithm extended with TriMedian and InsertionSort by Denis Ahrens
 * with all the tips from Robert Sedgewick (Algorithms in C++).
 * It uses TriMedian and InsertionSort for lists shorts than 4.
 * <fuhrmann@cs.tu-berlin.de>
 */
export class FastQSortAlgorithm {

  /** Sort method for an array, which contains stores' id.
   * @param a[]     a string array of business stores' ids  */
  static sortArray(a) {
    this.QuickSort(a, 0, a.length-1, Number);
    this.InsertionSort(a, 0, a.length-1, Number);
  }
  /** Sort method for a Vector, which contains multiful ShopVO objects.
   * @param _ShopList_IdValues     a Vector of ShopVO objects*/
  static sortVector(a) {
    const value = shop => shop.getPropertyValue();
    this.QuickSort(a, 0, a.length-1, value);
    this.InsertionSort(a, 0, a.length-1, value);
  }
  /**
   * I (Chon) modified this method to accept a String Array of business stores' ids.
   *
   * This is a generic version of C.A.R Hoare's Quick Sort
   * algorithm.  This will handle arrays that are already
   * sorted, and arrays with duplicate keys.<BR>
   *
   * If you think of a one dimensional array as going from
   * the lowest index on the left to the highest index on the right
   * then the parameters to this function are lowest index or
   * left and highest index or right.  The first time you call
   * this function it will be with the parameters 0, a.length - 1.
   *
   * @param a	   an integer array
   * @param l	 left boundary of array partition
   * @param r	 right boundary of array partition
   */
  static QuickSort(a, l, r, key) {
    if (r - l <= 4) return;
    let i = (r+l) >> 1, j = r-1;
    if (key(a[l]) > key(a[i])) this.swap(a,l,i);
    if (key(a[l]) > key(a[r])) this.swap(a,l,r);
    if (key(a[i]) > key(a[r])) this.swap(a,i,r);
    this.swap(a,i,j);
    i = l;
    const v = key(a[j]);
    for (;;) {
      while (key(a[++i]) < v) {}
      while (key(a[--j]) > v) {}
      if (j < i) break;
      this.swap(a,i,j);
    }
    this.swap(a,i,r-1);
    this.QuickSort(a,l,j,key);
    this.QuickSort(a,i+1,r,key);
  }
  /** Insertion Sort algorithm for a String Array.
   * @param a	 an String array
   * @param l	 left boundary of array partition
   * @param r	 right boundary of array partition*/
  static InsertionSort(a, l, r, key) {
    for (let i=l+1; i<=r; i++) {
      const v = a[i];
      let j=i;
      while (j>l && key(a[j-1]) > key(v)) { a[j] = a[j-1]; j--; }
      a[j] = v;
    }
  }
  /** Swap method for a String Array.
   * @param a       an String array
   * @param i	 the current array element index
   * @param j	 the target array index for swap*/
  static swap(a,i,j) { [a[i],a[j]] = [a[j],a[i]]; }
}
