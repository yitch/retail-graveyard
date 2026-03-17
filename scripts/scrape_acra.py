"""
ACRA Data Processor
Downloads and processes ACRA entity data from data.gov.sg
Filters for F&B businesses (SSIC codes 5610x–5630x) that have ceased operations.

Usage:
    python scripts/scrape_acra.py --output data/acra_fb_closures.csv
"""

import argparse
import csv
import json
import sys
from datetime import datetime
from pathlib import Path

try:
    import requests
except ImportError:
    print("Please install requests: pip install requests")
    sys.exit(1)

# F&B-related SSIC codes
FB_SSIC_CODES = {
    '56101': 'Licensed restaurants',
    '56102': 'Unlicensed restaurants',
    '56103': 'Cafes',
    '56104': 'Bars, pubs, nightclubs',
    '56109': 'Other food serving',
    '56201': 'Food caterers',
    '56301': 'Beverage serving',
    '47111': 'Convenience stores (food retail)',
    '47210': 'Food retail',
}

# SSIC to our category mapping
SSIC_TO_CATEGORY = {
    '56101': 'restaurant',
    '56102': 'restaurant',
    '56103': 'cafe',
    '56104': 'bar',
    '56109': 'food_court',
    '56201': 'ghost_kitchen',
    '56301': 'bar',
    '47111': 'grocery',
    '47210': 'grocery',
}

DATA_GOV_API = 'https://data.gov.sg/api/action/datastore_search'


def fetch_acra_data(resource_id: str, limit: int = 1000, offset: int = 0) -> dict:
    """Fetch a page of ACRA data from data.gov.sg."""
    params = {
        'resource_id': resource_id,
        'limit': limit,
        'offset': offset,
    }
    response = requests.get(DATA_GOV_API, params=params)
    response.raise_for_status()
    return response.json()


def is_fb_ssic(ssic_code: str) -> bool:
    """Check if SSIC code is F&B related."""
    if not ssic_code:
        return False
    code = ssic_code.strip()[:5]
    return code in FB_SSIC_CODES


def process_entity(record: dict) -> dict | None:
    """Process a single ACRA entity record."""
    ssic = record.get('ssic_code', '') or record.get('primary_ssic_code', '')
    if not is_fb_ssic(str(ssic)):
        return None

    status = (record.get('entity_status', '') or '').lower()
    if status not in ('ceased', 'struck off', 'dissolved'):
        return None

    name = record.get('entity_name', '') or record.get('company_name', '')
    uen = record.get('uen', '') or record.get('entity_number', '')
    reg_date = record.get('registration_date', '') or record.get('reg_date', '')
    cessation_date = record.get('cessation_date', '') or record.get('deregistration_date', '')

    if not name or not cessation_date:
        return None

    # Parse cessation year
    try:
        if len(cessation_date) >= 4:
            year = int(cessation_date[:4])
            if year < 2015 or year > 2025:
                return None
        else:
            return None
    except (ValueError, TypeError):
        return None

    ssic_str = str(ssic).strip()[:5]
    category = SSIC_TO_CATEGORY.get(ssic_str, 'restaurant')

    return {
        'name': name.strip(),
        'uen': uen.strip(),
        'ssic_code': ssic_str,
        'ssic_description': FB_SSIC_CODES.get(ssic_str, 'Unknown'),
        'category': category,
        'registration_date': reg_date,
        'cessation_date': cessation_date,
        'status': status,
    }


def main():
    parser = argparse.ArgumentParser(description='Process ACRA data for F&B closures')
    parser.add_argument('--resource-id', type=str,
                       help='data.gov.sg resource ID for ACRA dataset')
    parser.add_argument('--input', type=str,
                       help='Path to local ACRA CSV file (alternative to API)')
    parser.add_argument('--output', type=str, default='data/acra_fb_closures.csv',
                       help='Output CSV path')
    parser.add_argument('--format', choices=['csv', 'json'], default='csv',
                       help='Output format')
    args = parser.parse_args()

    results = []

    if args.input:
        # Process local CSV file
        print(f"Processing local file: {args.input}")
        with open(args.input, 'r', encoding='utf-8') as f:
            reader = csv.DictReader(f)
            for row in reader:
                processed = process_entity(row)
                if processed:
                    results.append(processed)
    elif args.resource_id:
        # Fetch from data.gov.sg API
        print(f"Fetching from data.gov.sg (resource: {args.resource_id})")
        offset = 0
        limit = 1000
        while True:
            print(f"  Fetching offset {offset}...")
            data = fetch_acra_data(args.resource_id, limit=limit, offset=offset)
            records = data.get('result', {}).get('records', [])
            if not records:
                break
            for record in records:
                processed = process_entity(record)
                if processed:
                    results.append(processed)
            offset += limit
            total = data.get('result', {}).get('total', 0)
            if offset >= total:
                break
    else:
        print("Please provide either --resource-id or --input")
        print("Example: python scripts/scrape_acra.py --resource-id <id>")
        print("Or: python scripts/scrape_acra.py --input data/acra_raw.csv")
        sys.exit(1)

    # Deduplicate by UEN
    seen_uens = set()
    unique_results = []
    for r in results:
        if r['uen'] and r['uen'] not in seen_uens:
            seen_uens.add(r['uen'])
            unique_results.append(r)
        elif not r['uen']:
            unique_results.append(r)

    results = unique_results

    # Sort by cessation date descending
    results.sort(key=lambda x: x['cessation_date'], reverse=True)

    # Output
    output_path = Path(args.output)
    output_path.parent.mkdir(parents=True, exist_ok=True)

    if args.format == 'json':
        with open(output_path.with_suffix('.json'), 'w') as f:
            json.dump(results, f, indent=2)
    else:
        if results:
            with open(output_path, 'w', newline='', encoding='utf-8') as f:
                writer = csv.DictWriter(f, fieldnames=results[0].keys())
                writer.writeheader()
                writer.writerows(results)

    print(f"\nProcessed {len(results)} F&B closures (2015-2025)")
    print(f"Output saved to: {output_path}")

    # Summary stats
    by_year = {}
    by_category = {}
    for r in results:
        year = r['cessation_date'][:4]
        by_year[year] = by_year.get(year, 0) + 1
        by_category[r['category']] = by_category.get(r['category'], 0) + 1

    print("\nBy year:")
    for year in sorted(by_year.keys(), reverse=True):
        print(f"  {year}: {by_year[year]}")

    print("\nBy category:")
    for cat, count in sorted(by_category.items(), key=lambda x: -x[1]):
        print(f"  {cat}: {count}")


if __name__ == '__main__':
    main()
