# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[7.1].define(version: 2026_07_09_070346) do
  create_table "amenities", force: :cascade do |t|
    t.integer "unit_id", null: false
    t.string "name", null: false
    t.text "description"
    t.string "status", default: "active"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["unit_id"], name: "index_amenities_on_unit_id"
  end

  create_table "amenity_attributes", force: :cascade do |t|
    t.integer "amenity_id", null: false
    t.string "attribute_name"
    t.string "attribute_value"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["amenity_id"], name: "index_amenity_attributes_on_amenity_id"
  end

  create_table "audit_logs", force: :cascade do |t|
    t.integer "user_id"
    t.string "action"
    t.string "record_type"
    t.bigint "record_id"
    t.text "changes_made"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["user_id"], name: "index_audit_logs_on_user_id"
  end

  create_table "bookings", force: :cascade do |t|
    t.string "booking_reference"
    t.integer "user_id", null: false
    t.integer "unit_id", null: false
    t.integer "amenity_id"
    t.date "booking_date"
    t.time "start_time"
    t.time "end_time"
    t.string "status", default: "pending"
    t.integer "no_of_people"
    t.text "remarks"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["amenity_id"], name: "index_bookings_on_amenity_id"
    t.index ["booking_reference"], name: "index_bookings_on_booking_reference", unique: true
    t.index ["unit_id"], name: "index_bookings_on_unit_id"
    t.index ["user_id"], name: "index_bookings_on_user_id"
  end

  create_table "buildings", force: :cascade do |t|
    t.integer "property_id", null: false
    t.string "name", null: false
    t.string "building_code"
    t.text "description"
    t.string "status", default: "active"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["property_id"], name: "index_buildings_on_property_id"
  end

  create_table "floors", force: :cascade do |t|
    t.integer "building_id", null: false
    t.integer "floor_number", null: false
    t.string "name"
    t.text "description"
    t.string "status", default: "available"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["building_id"], name: "index_floors_on_building_id"
  end

  create_table "maintenance_schedules", force: :cascade do |t|
    t.integer "unit_id", null: false
    t.date "start_date"
    t.date "end_date"
    t.text "reason"
    t.string "status", default: "scheduled"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["unit_id"], name: "index_maintenance_schedules_on_unit_id"
  end

  create_table "notifications", force: :cascade do |t|
    t.integer "user_id", null: false
    t.integer "booking_id"
    t.string "title"
    t.text "message"
    t.string "notification_type"
    t.boolean "is_read", default: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["booking_id"], name: "index_notifications_on_booking_id"
    t.index ["user_id"], name: "index_notifications_on_user_id"
  end

  create_table "properties", force: :cascade do |t|
    t.string "code", null: false
    t.string "name", null: false
    t.text "description"
    t.string "country"
    t.string "state"
    t.string "city"
    t.string "address"
    t.string "zipcode"
    t.string "status", default: "active"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["code"], name: "index_properties_on_code", unique: true
  end

  create_table "roles", force: :cascade do |t|
    t.string "name", null: false
    t.string "description"
    t.string "status", default: "active"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
  end

  create_table "unit_categories", force: :cascade do |t|
    t.string "name", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
  end

  create_table "unit_types", force: :cascade do |t|
    t.integer "unit_category_id", null: false
    t.string "name", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["unit_category_id"], name: "index_unit_types_on_unit_category_id"
  end

  create_table "units", force: :cascade do |t|
    t.integer "building_id", null: false
    t.integer "floor_id", null: false
    t.bigint "parent_id"
    t.string "name", null: false
    t.decimal "unit_price", precision: 10, scale: 2
    t.integer "capacity"
    t.decimal "booking_duration", precision: 8, scale: 2
    t.string "status", default: "active"
    t.boolean "is_bookable", default: true
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.integer "unit_type_id", null: false
    t.index ["building_id"], name: "index_units_on_building_id"
    t.index ["floor_id"], name: "index_units_on_floor_id"
    t.index ["unit_type_id"], name: "index_units_on_unit_type_id"
  end

  create_table "user_roles", force: :cascade do |t|
    t.integer "user_id", null: false
    t.integer "role_id", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["role_id"], name: "index_user_roles_on_role_id"
    t.index ["user_id", "role_id"], name: "index_user_roles_on_user_id_and_role_id", unique: true
    t.index ["user_id"], name: "index_user_roles_on_user_id"
  end

  create_table "users", force: :cascade do |t|
    t.string "first_name"
    t.string "last_name"
    t.string "email", null: false
    t.string "phone"
    t.string "password_digest"
    t.string "status", default: "active"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["email"], name: "index_users_on_email", unique: true
  end

  add_foreign_key "amenities", "units"
  add_foreign_key "amenity_attributes", "amenities"
  add_foreign_key "audit_logs", "users"
  add_foreign_key "bookings", "amenities"
  add_foreign_key "bookings", "units"
  add_foreign_key "bookings", "users"
  add_foreign_key "buildings", "properties"
  add_foreign_key "floors", "buildings"
  add_foreign_key "maintenance_schedules", "units"
  add_foreign_key "notifications", "bookings"
  add_foreign_key "notifications", "users"
  add_foreign_key "unit_types", "unit_categories"
  add_foreign_key "units", "buildings"
  add_foreign_key "units", "floors"
  add_foreign_key "units", "unit_types"
  add_foreign_key "units", "units", column: "parent_id"
  add_foreign_key "user_roles", "roles"
  add_foreign_key "user_roles", "users"
end
