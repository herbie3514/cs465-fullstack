/**
 * TripCatalogEngine
 * Enhances trip retrieval, sorting, searching, and pagination using
 * Map-based hash indexing (O(1)), Merge Sort (O(n log n)),
 * Binary Search (O(log n)), and bounded pagination.
 */
class TripCatalogEngine {
    constructor(trips = []) {
        this.rawTrips = Array.isArray(trips) ? [...trips] : [];
        this.tripCodeIndex = new Map();
        this.buildHashIndex(this.rawTrips);
    }

    /**
     * Builds an O(1) lookup hash map keyed by normalized trip code.
     * Time Complexity: O(n) build, O(1) subsequent lookups.
     * Space Complexity: O(n)
     */
    buildHashIndex(trips) {
        this.tripCodeIndex.clear();
        for (const trip of trips) {
            if (trip && trip.code) {
                this.tripCodeIndex.set(trip.code.trim().toUpperCase(), trip);
            }
        }
    }

    /**
     * Retrieves a single trip by code in O(1) average time.
     */
    getTripByCode(code) {
        if (!code || typeof code !== 'string') return null;
        return this.tripCodeIndex.get(code.trim().toUpperCase()) || null;
    }

    /**
     * Helper to extract comparable values for sorting.
     */
    getSortValue(trip, sortBy) {
        switch (sortBy) {
            case 'price':
            case 'perPerson':
                return parseFloat(trip.perPerson) || 0;
            case 'start':
                return new Date(trip.start).getTime() || 0;
            case 'name':
                return (trip.name || '').toLowerCase();
            case 'code':
            default:
                return (trip.code || '').toUpperCase();
        }
    }

    /**
     * Stable Merge Sort implementation.
     * Time Complexity: O(n log n) across best, average, and worst cases.
     * Space Complexity: O(n)
     */
    mergeSort(items, sortBy = 'code', order = 'asc') {
        if (!Array.isArray(items) || items.length <= 1) {
            return items;
        }

        const mid = Math.floor(items.length / 2);
        const left = this.mergeSort(items.slice(0, mid), sortBy, order);
        const right = this.mergeSort(items.slice(mid), sortBy, order);

        return this.merge(left, right, sortBy, order);
    }

    merge(left, right, sortBy, order) {
        const result = [];
        let i = 0;
        let j = 0;
        const direction = order === 'desc' ? -1 : 1;

        while (i < left.length && j < right.length) {
            const valA = this.getSortValue(left[i], sortBy);
            const valB = this.getSortValue(right[j], sortBy);

            if (valA <= valB && direction === 1) {
                result.push(left[i++]);
            } else if (valA >= valB && direction === -1) {
                result.push(left[i++]);
            } else {
                result.push(right[j++]);
            }
        }

        while (i < left.length) result.push(left[i++]);
        while (j < right.length) result.push(right[j++]);

        return result;
    }

    /**
     * Binary Search on a collection sorted ascending by trip code.
     * Time Complexity: O(log n)
     * Space Complexity: O(1)
     */
    binarySearchByCode(sortedTrips, targetCode) {
        if (!Array.isArray(sortedTrips) || sortedTrips.length === 0 || !targetCode) {
            return null;
        }

        const target = targetCode.trim().toUpperCase();
        let low = 0;
        let high = sortedTrips.length - 1;

        while (low <= high) {
            const mid = Math.floor((low + high) / 2);
            const midCode = (sortedTrips[mid].code || '').toUpperCase();

            if (midCode === target) {
                return sortedTrips[mid];
            } else if (midCode < target) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }

        return null;
    }

    /**
     * Filters, sorts (Merge Sort), and paginates trip results.
     */
    queryTrips({ search = '', maxPrice = null, sortBy = 'code', order = 'asc', page = 1, limit = 10 } = {}) {
        let filtered = [...this.rawTrips];

        if (search && search.trim() !== '') {
            const term = search.trim().toLowerCase();
            filtered = filtered.filter(trip =>
                (trip.name && trip.name.toLowerCase().includes(term)) ||
                (trip.resort && trip.resort.toLowerCase().includes(term)) ||
                (trip.code && trip.code.toLowerCase().includes(term))
            );
        }

        if (maxPrice !== null && !Number.isNaN(Number(maxPrice))) {
            const cap = Number(maxPrice);
            filtered = filtered.filter(trip => (parseFloat(trip.perPerson) || 0) <= cap);
        }

        const sorted = this.mergeSort(filtered, sortBy, order);

        const safeLimit = Math.max(1, parseInt(limit, 10) || 10);
        const totalItems = sorted.length;
        const totalPages = Math.max(1, Math.ceil(totalItems / safeLimit));
        const safePage = Math.min(Math.max(1, parseInt(page, 10) || 1), totalPages);
        const startIndex = (safePage - 1) * safeLimit;
        const data = sorted.slice(startIndex, startIndex + safeLimit);

        return {
            data,
            pagination: {
                totalItems,
                totalPages,
                currentPage: safePage,
                pageSize: safeLimit,
                hasNextPage: safePage < totalPages,
                hasPrevPage: safePage > 1
            }
        };
    }
}

module.exports = TripCatalogEngine;
