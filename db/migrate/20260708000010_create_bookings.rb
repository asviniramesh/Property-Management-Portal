class CreateBookings < ActiveRecord::Migration[7.1]
  def change
    create_table :bookings do |t|
      t.string :booking_reference
      t.references :user, null: false, foreign_key: true
      t.references :unit, null: false, foreign_key: true
      t.references :amenity, foreign_key: true
      t.date :booking_date
      t.time :start_time
      t.time :end_time
      t.string :status, default: 'pending'
      t.integer :no_of_people
      t.text :remarks

      t.timestamps
    end
    add_index :bookings, :booking_reference, unique: true
  end
end
